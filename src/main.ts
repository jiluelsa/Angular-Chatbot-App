import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';

// ✅ REQUIRED IMPORTS
import { provideStore } from '@ngrx/store';
import { chatReducer } from './app/store/chat/chat.reducer';

bootstrapApplication(AppComponent, {
  providers: [
    provideStore({
      chat: chatReducer
    })
  ]
});
