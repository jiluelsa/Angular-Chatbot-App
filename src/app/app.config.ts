import { ApplicationConfig } from '@angular/core';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { chatReducer } from './store/chat/chat.reducer';
import { ChatEffects } from './store/chat/chat.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideStore({ chat: chatReducer }),
    provideEffects([ChatEffects])
  ]
};
