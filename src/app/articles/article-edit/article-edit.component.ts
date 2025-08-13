import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Article, ArticleService } from '../services/article.service';

@Component({
  selector: 'app-article-edit',
  templateUrl: './article-edit.component.html',
})
export class ArticleEditComponent implements OnInit {
  articleId!: string;
  errorMessage: string | null = null;
  updating = false;

  articleForm = this.fb.group({
    title: ['', Validators.required],
    content: ['', Validators.required],
    image: [''],
    tags: [''],
  });

  constructor(
    private fb: FormBuilder,
    private articleService: ArticleService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.articleId = this.route.snapshot.paramMap.get('id')!;
    this.articleService.getArticleById(this.articleId).subscribe({
      next: (article) => {
        const tagsString = article.tags?.join(', ') || '';
        this.articleForm.patchValue({
          ...article,
          tags: tagsString,
        });
      },
      error: (err) => (this.errorMessage = err.error?.message),
    });
  }

  onSubmit() {
    if (this.articleForm.invalid) return;

    this.updating = true;

    const formValue = this.articleForm.value;

    const updateData: Article = {
      title: formValue.title || '',
      content: formValue.content || '',
      image: formValue.image || '',
      tags: formValue.tags
        ? formValue.tags.split(',').map((t: string) => t.trim())
        : [],
    };

    this.articleService.updateArticle(this.articleId, updateData).subscribe({
      next: () => {
        this.updating = false;
        this.router.navigate(['/articles']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to update article';
        this.updating = false;
      },
    });
  }
}
