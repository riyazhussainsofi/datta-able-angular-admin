import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CategoryService } from './services/category.service';

import { Category } from './models/category.model';
import { ApiResponse } from './models/api-response.model';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  templateUrl: './categories.html',
  styleUrls: ['./categories.scss']
})
export class Categories implements OnInit {

  // ============================================
  // Lists
  // ============================================

  categories: Category[] = [];
selectedFile!: File;
  // ============================================
  // Form
  // ============================================

  categoryForm!: FormGroup;

  // ============================================
  // Loading
  // ============================================

  loading = false;

  submitting = false;

  // ============================================
  // Modal States
  // ============================================

  showModal = false;

  showViewModal = false;

  // ============================================
  // Edit Mode
  // ============================================

  isEditMode = false;

  selectedCategoryId = 0;

  selectedCategory!: Category;

  // ============================================
  // Constructor
  // ============================================

  constructor(

    private fb: FormBuilder,

    private categoryService: CategoryService,

    private cdr: ChangeDetectorRef

  ) { }

  // ============================================
  // Init
  // ============================================

  ngOnInit(): void {

    this.initializeForm();

    this.loadCategories();

  }

  // ============================================
  // Form Initialization
  // ============================================

  initializeForm(): void {

    this.categoryForm = this.fb.group({

      name: [
        '',
        Validators.required
      ],

      description: [
        ''
      ],

      thumbnail: [
        ''
      ]

    });

  }

  // ============================================
  // Load Categories
  // ============================================

  loadCategories(): void {

    this.loading = true;

    this.categoryService.getCategories().subscribe({

      next: (response: ApiResponse<Category[]>) => {

        this.categories = response.data ?? [];

        this.loading = false;

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error(error);

        this.categories = [];

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

  // ============================================
  // Open Modal
  // ============================================

  openModal(): void {

    this.categoryForm.reset();

    this.isEditMode = false;

    this.selectedCategoryId = 0;

    this.showModal = true;

  }

  // ============================================
  // Close Modal
  // ============================================

  closeModal(): void {

    this.showModal = false;

    this.categoryForm.reset();

    this.isEditMode = false;

    this.selectedCategoryId = 0;

  }

  // ============================================
  // Open View Modal
  // ============================================

  openViewModal(): void {

    this.showViewModal = true;

  }

  // ============================================
  // Close View Modal
  // ============================================

  closeViewModal(): void {

    this.showViewModal = false;

  } 
    // ============================================
  // Save Category
  // ============================================

// ============================================
// Save Category
// ============================================

saveCategory(): void {

  if (this.categoryForm.invalid) {

    this.categoryForm.markAllAsTouched();

    return;

  }

  this.submitting = true;

  const formData = new FormData();

  formData.append('name', this.categoryForm.value.name);

  formData.append(
    'description',
    this.categoryForm.value.description ?? ''
  );

  if (this.selectedFile) {

    formData.append('thumbnail', this.selectedFile);

  }

  this.categoryService.addCategory(formData).subscribe({

    next: () => {

      alert('Category Added Successfully');

      this.submitting = false;

      this.closeModal();

      this.loadCategories();

    },

    error: (error) => {

      console.error(error);

      this.submitting = false;

      alert('Unable to add category.');

    }

  });

}

  // ============================================
  // Edit Category
  // ============================================

  editCategory(category: Category): void {

    this.isEditMode = true;

    this.selectedCategoryId = category.categoryId;

    this.categoryForm.patchValue({

      name: category.name,

      description: category.description,

      thumbnail: category.thumbnail

    });

    this.showModal = true;

  }

  // ============================================
  // Update Category
  // ============================================

  updateCategory(): void {

    if (this.categoryForm.invalid) {

      this.categoryForm.markAllAsTouched();

      return;

    }

    this.submitting = true;

    const payload = {

      categoryId: this.selectedCategoryId,

      ...this.categoryForm.value

    };

    this.categoryService.updateCategory(payload).subscribe({

      next: () => {

        alert('Category Updated Successfully');

        this.submitting = false;

        this.closeModal();

        this.loadCategories();

      },

      error: (error) => {

        console.error(error);

        this.submitting = false;

        alert('Unable to update category.');

      }

    });

  }

  // ============================================
  // Delete Category
  // ============================================

  deleteCategory(id: number): void {

    const confirmed = confirm('Are you sure you want to delete this category?');

    if (!confirmed) {

      return;

    }

    this.categoryService.deleteCategory(id).subscribe({

      next: () => {

        alert('Category Deleted Successfully');

        this.loadCategories();

      },

      error: (error) => {

        console.error(error);

        alert('Unable to delete category.');

      }

    });

  }

  // ============================================
  // View Category
  // ============================================

  viewCategory(category: Category): void {

    this.selectedCategory = category;

    this.showViewModal = true;

  }

  // ============================================
  // Image Upload
  // ============================================

onImageSelected(event: Event): void {

  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {

    this.selectedFile = input.files[0];

  }

}
getImageUrl(thumbnail: string | null | undefined): string {

  if (!thumbnail) {
    return 'assets/images/category/electric/cate-1.jpg';
  }

  if (thumbnail.startsWith('data:image')) {
    return thumbnail;
  }

  return 'https://localhost:7178/uploads/categories/' + thumbnail;
}

  // ============================================
  // Getters
  // ============================================

  get f() {

    return this.categoryForm.controls;

  }

}