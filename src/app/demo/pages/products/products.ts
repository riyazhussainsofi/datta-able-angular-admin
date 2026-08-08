import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ProductService } from './services/product.service';
import { CategoryService } from './services/category.service';

import { Product } from './models/product.model';
import { Category } from './models/category.model';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  templateUrl: './products.html',
  styleUrls: ['./products.scss']
})
export class Products implements OnInit {

  // ==========================
  // Lists
  // ==========================

  products: Product[] = [];
selectedFile!: File;
  categories: Category[] = [];

  // ==========================
  // Form
  // ==========================

  productForm!: FormGroup;

  // ==========================
  // Loading
  // ==========================

  loading = false;

  submitting = false;

  // ==========================
  // Modal States
  // ==========================

  showModal = false;

  showViewModal = false;

  // ==========================
  // Edit Mode
  // ==========================

  isEditMode = false;

  selectedProductId = 0;

  selectedProduct!: Product;

  // ==========================
  // Constructor
  // ==========================

 constructor(
  private fb: FormBuilder,
  private productService: ProductService,
  private categoryService: CategoryService,
  private cdr: ChangeDetectorRef
) {}

  // ==========================
  // Init
  // ==========================

  ngOnInit(): void {

    this.initializeForm();

    this.loadCategories();

    this.loadProducts();

  }

  // ==========================
  // Form Initialization
  // ==========================

  initializeForm(): void {

    this.productForm = this.fb.group({

      name: [
        '',
        Validators.required
      ],

      description: [
        ''
      ],

      price: [
        '',
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      thumbnail: [
        ''
      ],

      categoryId: [
        '',
        Validators.required
      ]

    });

  }

  // ==========================
  // Load Products
  // ==========================

 loadProducts(): void {

  this.loading = true;

  this.productService.getProducts().subscribe({

    next: (response) => {

      this.products = response.data ?? [];

      this.loading = false;

      this.cdr.detectChanges();   // <-- Add this

    },

    error: (err) => {

      console.error(err);

      this.loading = false;

      this.cdr.detectChanges();   // <-- Add this

    }

  });

}

  // ==========================
  // Load Categories
  // ==========================

  loadCategories(): void {

    this.categoryService.getCategories().subscribe({

      next: (response) => {

        this.categories = response.data ?? [];

      },

      error: (error) => {

        console.error(error);

        this.categories = [];

      }

    });

  }

  // ==========================
  // Open Add Modal
  // ==========================

  openModal(): void {

    this.productForm.reset();

    this.isEditMode = false;

    this.selectedProductId = 0;

    this.showModal = true;

  }

  // ==========================
  // Close Modal
  // ==========================

  closeModal(): void {

    this.showModal = false;

    this.productForm.reset();

    this.isEditMode = false;

    this.selectedProductId = 0;

  }

  // ==========================
  // Open View Modal
  // ==========================

  openViewModal(): void {

    this.showViewModal = true;

  }

  // ==========================
  // Close View Modal
  // ==========================

  closeViewModal(): void {

    this.showViewModal = false;

  }


// ============================================
// Save Product
// ============================================

saveProduct(): void {

  if (this.productForm.invalid) {
    this.productForm.markAllAsTouched();
    return;
  }

  this.submitting = true;

  const formData = new FormData();

  formData.append('name', this.productForm.value.name);
  formData.append('description', this.productForm.value.description ?? '');
  formData.append('price', this.productForm.value.price.toString());
  formData.append('categoryId', this.productForm.value.categoryId.toString());

  if (this.selectedFile) {
    formData.append('thumbnail', this.selectedFile);
  }

  this.productService.addProduct(formData).subscribe({

    next: () => {

      alert('Product Added Successfully');

      this.submitting = false;

      this.closeModal();

      this.loadProducts();

    },

    error: (error) => {

      console.error(error);

      this.submitting = false;

      alert('Unable to add product.');

    }

  });

}
// ============================================
// Edit Product
// ============================================

editProduct(product: Product): void {

  this.isEditMode = true;

  this.selectedProductId = product.productId;

  this.productForm.patchValue({

    name: product.name,

    description: product.description,

    price: product.price,

    thumbnail: product.thumbnail,

    categoryId: product.categoryId

  });

  this.showModal = true;

}

// ============================================
// Update Product
// ============================================

updateProduct(): void {

  if (this.productForm.invalid) {

    this.productForm.markAllAsTouched();

    return;

  }

  this.submitting = true;

  const payload = {

    productId: this.selectedProductId,

    ...this.productForm.value,

    categoryId: Number(this.productForm.value.categoryId)

  };

  this.productService.updateProduct(payload).subscribe({

    next: () => {

      alert('Product Updated Successfully');

      this.submitting = false;

      this.closeModal();

      this.loadProducts();

    },

    error: (error) => {

      console.error(error);

      this.submitting = false;

      alert('Unable to update product.');

    }

  });

}

// ============================================
// Delete Product
// ============================================

deleteProduct(id: number): void {

  const confirmed = confirm('Are you sure you want to delete this product?');

  if (!confirmed) {

    return;

  }

  this.productService.deleteProduct(id).subscribe({

    next: () => {

      alert('Product Deleted Successfully');

      this.loadProducts();

    },

    error: (error) => {

      console.error(error);

      alert('Unable to delete product.');

    }

  });

}

// ============================================
// View Product
// ============================================

viewProduct(product: Product): void {

  this.selectedProduct = product;

  this.showViewModal = true;

}

// ============================================
// Image Upload
// ============================================

onImageSelected(event: Event): void {

  const input = event.target as HTMLInputElement;

  if (!input.files?.length) return;

  this.selectedFile = input.files[0];

}

// ============================================
// Getters
// ============================================

get f() {
  return this.productForm.controls;
}

}