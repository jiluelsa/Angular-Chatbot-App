import { Message } from './chat.model';

export interface ChatState {
  messages: Message[];
  loading: boolean;
}

export const initialChatState: ChatState = {
  messages: [],
  loading: false
};
