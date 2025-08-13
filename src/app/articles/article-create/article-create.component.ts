import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Article, ArticleService } from '../services/article.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-article-create',
  templateUrl: './article-create.component.html',
  styleUrls: ['./article-create.component.css'],
})
export class ArticleCreateComponent {
  isSubmitting = false;
  errorMessage: string | null = null;

  articleForm = this.fb.group({
    title: ['', Validators.required],
    content: ['', Validators.required],
    image: [''],
    tags: [''],
  });

  constructor(
    private fb: FormBuilder,
    private articleService: ArticleService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.articleForm.invalid) return;

    this.isSubmitting = true;

    const formValue: Article = {
      title: this.articleForm.value.title || '',
      content: this.articleForm.value.content || '',
      image: this.articleForm.value.image || '',
      tags: this.articleForm.value.tags
        ? this.articleForm.value.tags.split(',').map((t: string) => t.trim())
        : [],
    };

    this.articleService.createArticle(formValue).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/articles']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to create article';
        this.isSubmitting = false;
      },
    });
  }
}
