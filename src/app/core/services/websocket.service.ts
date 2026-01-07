import { Injectable, signal } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { InboxMessage, ConversationUpdate } from '../models/inbox.model';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private messageSubject = new Subject<InboxMessage>();
  private conversationUpdateSubject = new Subject<ConversationUpdate>();
  private _isConnected = signal(false);

  isConnected = this._isConnected.asReadonly();

  constructor() {
    // Mock WebSocket connection - replace with actual WebSocket implementation
    this.connect();
  }

  connect(): void {
    // Mock connection
    this._isConnected.set(true);
    console.log('WebSocket connected (mock)');
  }

  disconnect(): void {
    this._isConnected.set(false);
    console.log('WebSocket disconnected');
  }

  sendMessage(message: Partial<InboxMessage>): void {
    // Mock sending message
    console.log('Sending message:', message);
  }

  onMessage(): Observable<InboxMessage> {
    return this.messageSubject.asObservable();
  }

  onConversationUpdate(): Observable<ConversationUpdate> {
    return this.conversationUpdateSubject.asObservable();
  }

  // Mock method to simulate incoming messages
  simulateIncomingMessage(message: InboxMessage): void {
    this.messageSubject.next(message);
  }

  simulateConversationUpdate(update: ConversationUpdate): void {
    this.conversationUpdateSubject.next(update);
  }
}

