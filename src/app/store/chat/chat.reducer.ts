import { createReducer, on } from '@ngrx/store';
import * as ChatActions from './chat.actions';
import { Message } from './chat.model';

export interface ChatState {
  messages: Message[];
}

export const initialState: ChatState = {
  messages: []
};

export const chatReducer = createReducer(
  initialState,

  on(ChatActions.userMessage, (state, { message }) => ({
    messages: [...state.messages, { sender: 'user', text: message }]
  })),

  on(ChatActions.receiveMessage, (state, { message }) => ({
    messages: [...state.messages, { sender: 'bot', text: message }]
  }))
);
