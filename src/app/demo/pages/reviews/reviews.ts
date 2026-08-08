import {
  environment
} from 'src/environments/environment';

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
  selector: 'app-reviews',

  standalone: true,

  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule
  ],

  templateUrl: './reviews.html',

  styleUrls: ['./reviews.scss']
})

export class Reviews
implements OnInit {

  reviews: any[] = [];

  products: any[] = [];

  reviewForm!: FormGroup;

  showModal = false;

  isEditMode = false;

  selectedReviewId = 0;

  apiUrl =
    `${environment.apiUrl}/Review`;

  productApiUrl =
    `${environment.apiUrl}/Product`;

  constructor(

    private http: HttpClient,

    private fb: FormBuilder,

    private cdr: ChangeDetectorRef

  ) { }

  ngOnInit(): void {

    this.reviewForm =
      this.fb.group({

        reviewerName: [
          '',
          Validators.required
        ],

        reviewerEmail: [
          '',
          [
            Validators.required,
            Validators.email
          ]
        ],

        rating: [
          '',
          Validators.required
        ],

        reviewMessage: [
          '',
          Validators.required
        ],

        isApproved: [false],

        productId: [
          '',
          Validators.required
        ]

      });

    this.loadReviews();

    this.loadProducts();

  }

  loadReviews(): void {

    this.http
      .get<any[]>(this.apiUrl)
      .subscribe({

        next: (res) => {

          console.log(
            'Reviews:',
            res
          );

          this.reviews = [...res];

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.log(
            'Load Reviews Error:',
            err
          );

        }

      });

  }

  loadProducts(): void {

    this.http
      .get<any[]>(this.productApiUrl)
      .subscribe({

        next: (res) => {

          console.log(
            'Products:',
            res
          );

          this.products = [...res];

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.log(
            'Load Products Error:',
            err
          );

        }

      });

  }

  openModal(): void {

    this.showModal = true;

  }

  closeModal(): void {

    this.showModal = false;

    this.reviewForm.reset({

      isApproved: false

    });

    this.isEditMode = false;

    this.selectedReviewId = 0;

  }

  saveReview(): void {

    if (this.reviewForm.invalid) {

      this.reviewForm.markAllAsTouched();

      return;

    }

    const payload = {

      reviewerName:
        this.reviewForm.value
          .reviewerName,

      reviewerEmail:
        this.reviewForm.value
          .reviewerEmail,

      rating:
        Number(
          this.reviewForm.value
            .rating
        ),

      reviewMessage:
        this.reviewForm.value
          .reviewMessage,

      productId:
        Number(
          this.reviewForm.value
            .productId
        )

    };

    console.log(
      'Save Payload:',
      payload
    );

    this.http
      .post(
        this.apiUrl,
        payload
      )
      .subscribe({

        next: (res) => {

          console.log(
            'Review Added:',
            res
          );

          this.loadReviews();

          this.cdr.detectChanges();

          this.closeModal();

          alert(
            'Review Added Successfully'
          );

        },

        error: (err) => {

          console.log(
            'Save Review Error:',
            err
          );

          alert(
            'Something went wrong'
          );

        }

      });

  }

  editReview(item: any): void {

    this.isEditMode = true;

    this.selectedReviewId =
      item.reviewId;

    this.reviewForm.patchValue({

      reviewerName:
        item.reviewerName,

      reviewerEmail:
        item.reviewerEmail,

      rating:
        item.rating,

      reviewMessage:
        item.reviewMessage,

      isApproved:
        item.isApproved,

      productId:
        item.productId

    });

    this.showModal = true;

  }

  updateReview(): void {

    if (this.reviewForm.invalid) {

      this.reviewForm.markAllAsTouched();

      return;

    }

    const payload = {

      reviewId:
        this.selectedReviewId,

      reviewerName:
        this.reviewForm.value
          .reviewerName,

      reviewerEmail:
        this.reviewForm.value
          .reviewerEmail,

      rating:
        Number(
          this.reviewForm.value
            .rating
        ),

      reviewMessage:
        this.reviewForm.value
          .reviewMessage,

      isApproved:
        this.reviewForm.value
          .isApproved,

      productId:
        Number(
          this.reviewForm.value
            .productId
        )

    };

    console.log(
      'Update Payload:',
      payload
    );

    this.http
      .put(
        this.apiUrl,
        payload
      )
      .subscribe({

        next: (res) => {

          console.log(
            'Review Updated:',
            res
          );

          this.loadReviews();

          this.cdr.detectChanges();

          this.closeModal();

          alert(
            'Review Updated Successfully'
          );

        },

        error: (err) => {

          console.log(
            'Update Review Error:',
            err
          );

          alert(
            'Update Failed'
          );

        }

      });

  }

  deleteReview(id: number): void {

    const confirmDelete =
      confirm(
        'Delete this review?'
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

          this.loadReviews();

          this.cdr.detectChanges();

          alert(
            'Review Deleted Successfully'
          );

        },

        error: (err) => {

          console.log(
            'Delete Review Error:',
            err
          );

          alert(
            'Delete Failed'
          );

        }

      });

  }

}