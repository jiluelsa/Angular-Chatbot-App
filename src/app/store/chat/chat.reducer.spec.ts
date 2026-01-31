import { chatReducer } from './chat.reducer';
import { initialChatState } from './chat.state';
import { userMessage } from './chat.actions';

describe('Chat Reducer', () => {

  it('should add user message to messages array', () => {
    const action = userMessage({ message: 'Hello' });

    const state = chatReducer(initialChatState, action);

    expect(state.messages.length).toBe(1);
    expect(state.messages[0].text).toBe('Hello');
    expect(state.messages[0].sender).toBe('user');
  });

});
