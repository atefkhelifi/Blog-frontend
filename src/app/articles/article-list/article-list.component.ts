import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Article, ArticleService } from '../services/article.service';

@Component({
  selector: 'app-article-list',
  templateUrl: './article-list.component.html',
})
export class ArticleListComponent implements OnInit {
  articles: Article[] = [];
  errorMessage: string | null = null;

  constructor(private articleService: ArticleService, private router: Router) {}

  ngOnInit() {
    this.loadArticles();
  }

  loadArticles() {
    this.articleService.getArticles().subscribe({
      next: (data) => {
        this.articles = data;
      },
      error: (err) =>
        (this.errorMessage = err.error?.message || 'Failed to load articles'),
    });
  }

  editArticle(id: string) {
    this.router.navigate(['/articles/edit', id]);
  }

  deleteArticle(id: string) {
    if (!confirm('Are you sure you want to delete this article?')) return;

    this.articleService.deleteArticle(id).subscribe({
      next: () => this.loadArticles(),
      error: (err) =>
        (this.errorMessage = err.error?.message || 'Delete failed'),
    });
  }
}
