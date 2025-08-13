import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommentService, Comment } from '../services/comment.service';
import { SocketService } from '../services/socket.service';

@Component({
  selector: 'app-comments',
  templateUrl: './comments.component.html',
  styleUrls: ['./comments.component.css'],
})
export class CommentsComponent implements OnInit {
  @Input() articleId!: string;
  comments: Comment[] = [];
  commentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private commentService: CommentService,
    private socketService: SocketService
  ) {
    this.commentForm = this.fb.group({
      content: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadComments();

    if (this.articleId) {
      this.socketService.joinArticleRoom(this.articleId);

      this.socketService.onNewComment((comment: Comment) => {
        if (comment.article === this.articleId) {
          this.comments.push(comment);
        }
      });
    }
  }

  submitComment() {
    if (this.commentForm.invalid) return;

    const comment = {
      content: this.commentForm.value.content,
      article: this.articleId,
    };

    this.commentService.createComment(comment).subscribe({
      next: (newComment) => {
        this.commentForm.reset();
      },
      error: (err) => console.error(err),
    });
  }

  loadComments(): void {
    this.commentService.getCommentsByArticle(this.articleId).subscribe({
      next: (comments) => (this.comments = comments),
      error: (err) => console.error('Error loading comments:', err),
    });
  }
}
