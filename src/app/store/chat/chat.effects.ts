import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, delay } from 'rxjs/operators';
import * as ChatActions from './chat.actions';

@Injectable()
export class ChatEffects {

  botReply$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ChatActions.userMessage),
      delay(500),
      map(() =>
        ChatActions.receiveMessage({ message: 'Hello from bot 👋' })
      )
    )
  );

  constructor(private actions$: Actions) {}
}
