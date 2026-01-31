import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Message } from '../store/chat/chat.model';
import { userMessage } from '../store/chat/chat.actions';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.css']
})
export class ChatComponent {

  title = 'Chat Assistant';
  messageText = '';

  messages$: Observable<Message[]>;

  constructor(private store: Store<{ chat: { messages: Message[] } }>) {
    this.messages$ = this.store.select(state => state.chat.messages);
  }

  sendMessage() {
    if (!this.messageText.trim()) return;

    this.store.dispatch(
      userMessage({ message: this.messageText })
    );

    this.messageText = '';
  }
}
