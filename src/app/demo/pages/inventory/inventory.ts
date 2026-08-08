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
  selector: 'app-inventory',

  standalone: true,

  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule
  ],

  templateUrl: './inventory.html',

  styleUrls: ['./inventory.scss']
})

export class Inventory
implements OnInit {

  inventories: any[] = [];

  lowStockItems: any[] = [];

  products: any[] = [];

  inventoryForm!: FormGroup;

  showModal = false;

  showViewModal = false;

  isEditMode = false;

  selectedInventoryId = 0;

  selectedInventory: any = null;

  private readonly baseApiUrl =
    environment.apiUrl;

  apiUrl =
    `${this.baseApiUrl}/Inventory`;

  productApiUrl =
    `${this.baseApiUrl}/Product`;

  constructor(

    private http: HttpClient,

    private cdr: ChangeDetectorRef,

    private fb: FormBuilder

  ) { }

  ngOnInit(): void {

    this.inventoryForm =
      this.fb.group({

        currentStock: [
          0,
          Validators.required
        ],

        reservedStock: [0],

        lowStockThreshold: [5],

        productId: [
          '',
          Validators.required
        ]

      });

    this.loadInventories();

    this.loadProducts();

    this.loadLowStock();

  }

  openModal(): void {

    this.showModal = true;

  }

  closeModal(): void {

    this.showModal = false;

    this.inventoryForm.reset();

    this.isEditMode = false;

    this.selectedInventoryId = 0;

  }

  closeViewModal(): void {

    this.showViewModal = false;

  }

  loadInventories(): void {

    this.http
      .get<any[]>(this.apiUrl)
      .subscribe({

        next: (response) => {

          this.inventories = response;

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

  loadProducts(): void {

    this.http
      .get<any[]>(this.productApiUrl)
      .subscribe({

        next: (response) => {

          this.products = response;

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

  loadLowStock(): void {

    this.http
      .get<any[]>(
        `${this.apiUrl}/low-stock`
      )
      .subscribe({

        next: (response) => {

          this.lowStockItems = response;

        },

        error: (error) => {

          console.log(error);

        }

      });

  }

  getTotalStock(): number {

    return this.inventories.reduce(

      (
        total,
        item
      ) =>

        total +
        item.currentStock,

      0

    );

  }

  saveInventory(): void {

    if (
      this.inventoryForm.invalid
    ) {

      this.inventoryForm
        .markAllAsTouched();

      return;

    }

    const payload = {

      currentStock: Number(
        this.inventoryForm.value
          .currentStock
      ),

      reservedStock: Number(
        this.inventoryForm.value
          .reservedStock
      ),

      lowStockThreshold: Number(
        this.inventoryForm.value
          .lowStockThreshold
      ),

      productId: Number(
        this.inventoryForm.value
          .productId
      )

    };

    this.http
      .post(
        this.apiUrl,
        payload
      )
      .subscribe({

        next: () => {

          alert(
            'Inventory Added Successfully'
          );

          this.closeModal();

          this.loadInventories();

          this.loadLowStock();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Something went wrong'
          );

        }

      });

  }

  editInventory(
    item: any
  ): void {

    this.isEditMode = true;

    this.selectedInventoryId =
      item.inventoryId;

    this.inventoryForm
      .patchValue({

        currentStock:
          item.currentStock,

        reservedStock:
          item.reservedStock,

        lowStockThreshold:
          item.lowStockThreshold,

        productId:
          item.productId

      });

    this.showModal = true;

  }

  updateInventory(): void {

    if (
      this.inventoryForm.invalid
    ) {

      this.inventoryForm
        .markAllAsTouched();

      return;

    }

    const payload = {

      inventoryId:
        this.selectedInventoryId,

      currentStock: Number(
        this.inventoryForm.value
          .currentStock
      ),

      reservedStock: Number(
        this.inventoryForm.value
          .reservedStock
      ),

      lowStockThreshold: Number(
        this.inventoryForm.value
          .lowStockThreshold
      ),

      productId: Number(
        this.inventoryForm.value
          .productId
      )

    };

    this.http
      .put(
        this.apiUrl,
        payload
      )
      .subscribe({

        next: () => {

          alert(
            'Inventory Updated Successfully'
          );

          this.closeModal();

          this.loadInventories();

          this.loadLowStock();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Update Failed'
          );

        }

      });

  }

  deleteInventory(
    id: number
  ): void {

    const confirmDelete =
      confirm(
        'Are you sure you want to delete this inventory?'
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
            'Inventory Deleted Successfully'
          );

          this.loadInventories();

          this.loadLowStock();

        },

        error: (error) => {

          console.log(error);

          alert(
            'Delete Failed'
          );

        }

      });

  }

  viewInventory(
    item: any
  ): void {

    this.selectedInventory =
      item;

    this.showViewModal = true;

  }

}