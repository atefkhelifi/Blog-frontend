import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ArticlesRoutingModule } from './articles-routing.module';
import { ArticleCreateComponent } from './article-create/article-create.component';
import { ArticleDetailComponent } from './article-detail/article-detail.component';
import { ArticleListComponent } from './article-list/article-list.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ArticleEditComponent } from './article-edit/article-edit.component';
import { CommentsComponent } from './comments/comments.component';

@NgModule({
  declarations: [
    ArticleListComponent,
    ArticleCreateComponent,
    ArticleDetailComponent,
    ArticleEditComponent,
    CommentsComponent,
  ],
  imports: [CommonModule, ReactiveFormsModule, ArticlesRoutingModule],
})
export class ArticlesModule {}
