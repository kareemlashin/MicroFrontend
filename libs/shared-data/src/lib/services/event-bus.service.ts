import { Injectable } from '@angular/core';
import { Subject, Observable, filter, map } from 'rxjs';

export interface AppEvent<T = unknown> {
  type: string;
  payload?: T;
  source?: string;
}

@Injectable({ providedIn: 'root' })
export class EventBusService {
  private eventSubject = new Subject<AppEvent>();

  emit<T>(type: string, payload?: T, source?: string): void {
    this.eventSubject.next({ type, payload, source });
  }

  on<T>(type: string): Observable<T | undefined> {
    return this.eventSubject.pipe(
      filter(event => event.type === type),
      map(event => event.payload as T)
    );
  }

  onAny(): Observable<AppEvent> {
    return this.eventSubject.asObservable();
  }
}

// Common event types
export const AppEvents = {
  USER_LOGGED_IN: 'user:logged_in',
  USER_LOGGED_OUT: 'user:logged_out',
  CART_UPDATED: 'cart:updated',
  CART_ITEM_ADDED: 'cart:item_added',
  NOTIFICATION: 'app:notification',
  NAVIGATE: 'app:navigate',
} as const;
