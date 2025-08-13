import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Comment } from './comment.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SocketService {
  private socket!: Socket;

  constructor() {
    this.socket = io('http://localhost:3000', {
      autoConnect: true,
      transports: ['websocket'],
    });
  }

  joinArticleRoom(articleId: string) {
    if (this.socket) this.socket.emit('joinRoom', articleId);
  }

  onNewComment(callback: (comment: Comment) => void) {
    if (this.socket) this.socket.on('newComment', callback);
  }

  emitComment(comment: Comment) {
    if (this.socket) this.socket.emit('addComment', comment);
  }
}
