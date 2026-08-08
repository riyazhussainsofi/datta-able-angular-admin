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
  Validators,
  FormsModule
}
from '@angular/forms';

import { environment }
from 'src/environments/environment';

@Component({
  selector: 'app-suppliers',

  standalone: true,

  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],

  templateUrl: './suppliers.html',

  styleUrls: ['./suppliers.scss']
})

export class Suppliers
implements OnInit {

  suppliers: any[] = [];

  filteredSuppliers: any[] = [];

  supplierForm!: FormGroup;

  searchKeyword = '';

  activeSuppliers = 0;

  inactiveSuppliers = 0;

  showModal = false;

  showViewModal = false;

  isEditMode = false;

  selectedSupplierId = 0;

  selectedSupplier: any = null;

  apiUrl =
    `${environment.apiUrl}/Supplier`;

  constructor(

    private http: HttpClient,

    private cdr: ChangeDetectorRef,

    private fb: FormBuilder

  ) { }

  ngOnInit(): void {

    this.supplierForm =
      this.fb.group({

        supplierName: [
          '',
          Validators.required
        ],

        companyName: [
          '',
          Validators.required
        ],

        email: [
          '',
          [
            Validators.required,
            Validators.email
          ]
        ],

        phoneNumber: [
          '',
          Validators.required
        ],

        address: [''],

        isActive: [true]

      });

    this.loadSuppliers();

  }

  openModal(): void {

    this.showModal = true;

  }

  closeModal(): void {

    this.showModal = false;

    this.supplierForm.reset({

      isActive: true

    });

    this.isEditMode = false;

    this.selectedSupplierId = 0;

  }

  closeViewModal(): void {

    this.showViewModal = false;

  }

  loadSuppliers(): void {

    this.http
      .get<any[]>(this.apiUrl)
      .subscribe({

        next: (response) => {

          this.suppliers = response;

          this.filteredSuppliers =
            response;

          this.activeSuppliers =
            response.filter(
              (x: any) =>
                x.isActive
            ).length;

          this.inactiveSuppliers =
            response.filter(
              (x: any) =>
                !x.isActive
            ).length;

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

  searchSuppliers(): void {

    if (!this.searchKeyword) {

      this.filteredSuppliers =
        this.suppliers;

      return;

    }

    this.filteredSuppliers =
      this.suppliers.filter((x) =>

        x.supplierName
          ?.toLowerCase()
          .includes(
            this.searchKeyword
              .toLowerCase()
          )

        ||

        x.companyName
          ?.toLowerCase()
          .includes(
            this.searchKeyword
              .toLowerCase()
          )

      );

  }

  saveSupplier(): void {

    if (
      this.supplierForm.invalid
    ) {

      this.supplierForm
        .markAllAsTouched();

      return;

    }

    const payload = {

      supplierName:
        this.supplierForm.value
          .supplierName,

      companyName:
        this.supplierForm.value
          .companyName,

      email:
        this.supplierForm.value
          .email,

      phoneNumber:
        this.supplierForm.value
          .phoneNumber,

      address:
        this.supplierForm.value
          .address

    };

    this.http
      .post(
        this.apiUrl,
        payload
      )
      .subscribe({

        next: () => {

          alert(
            'Supplier Added Successfully'
          );

          this.closeModal();

          this.loadSuppliers();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Something went wrong'
          );

        }

      });

  }

  editSupplier(
    item: any
  ): void {

    this.isEditMode = true;

    this.selectedSupplierId =
      item.supplierId;

    this.supplierForm
      .patchValue({

        supplierName:
          item.supplierName,

        companyName:
          item.companyName,

        email:
          item.email,

        phoneNumber:
          item.phoneNumber,

        address:
          item.address,

        isActive:
          item.isActive

      });

    this.showModal = true;

  }

  updateSupplier(): void {

    if (
      this.supplierForm.invalid
    ) {

      this.supplierForm
        .markAllAsTouched();

      return;

    }

    const payload = {

      supplierId:
        this.selectedSupplierId,

      supplierName:
        this.supplierForm.value
          .supplierName,

      companyName:
        this.supplierForm.value
          .companyName,

      email:
        this.supplierForm.value
          .email,

      phoneNumber:
        this.supplierForm.value
          .phoneNumber,

      address:
        this.supplierForm.value
          .address,

      isActive:
        this.supplierForm.value
          .isActive

    };

    this.http
      .put(
        this.apiUrl,
        payload
      )
      .subscribe({

        next: () => {

          alert(
            'Supplier Updated Successfully'
          );

          this.closeModal();

          this.loadSuppliers();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Update Failed'
          );

        }

      });

  }

  deleteSupplier(
    id: number
  ): void {

    const confirmDelete =
      confirm(
        'Are you sure you want to delete this supplier?'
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
            'Supplier Deleted Successfully'
          );

          this.loadSuppliers();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Delete Failed'
          );

        }

      });

  }

  viewSupplier(
    item: any
  ): void {

    this.selectedSupplier =
      item;

    this.showViewModal = true;

  }

}