import { createAction, props } from '@ngrx/store';

export const userMessage = createAction(
  '[Chat] User Message',
  props<{ message: string }>()
);

export const receiveMessage = createAction(
  '[Chat] Receive Message',
  props<{ message: string }>()
);
