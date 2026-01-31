import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  getBotReply(userText: string): Observable<string> {
    console.log('Bot service called with:', userText);

    return of(`Bot reply to: ${userText}`).pipe(
      delay(500)
    );
  }
}
