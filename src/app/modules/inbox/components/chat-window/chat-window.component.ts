import { Component, Input, Output, EventEmitter, OnInit, signal, computed, ViewChild, ElementRef, AfterViewChecked, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AvatarComponent } from '../../../../shared/components/avatar/avatar.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { TagComponent } from '../../../../shared/components/tag/tag.component';
import { Conversation, InboxMessage } from '../../../../core/models/inbox.model';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AvatarComponent,
    BadgeComponent,
    TagComponent
  ],
  template: `
    <div class="chat-window" *ngIf="conversation(); else emptyState">
      <!-- Chat Header -->
      <div class="chat-header">
        <div class="chat-contact-info">
          <app-avatar
            [name]="conversation()!.contactName"
            [avatarUrl]="conversation()!.contactAvatar"
            size="md"
            [showStatus]="true"
            [isOnline]="conversation()!.isOnline ?? false"
          ></app-avatar>
          <div class="contact-details">
            <div class="contact-name-row">
              <h3 class="contact-name">{{ conversation()!.contactName }}</h3>
              <div class="tags-container" *ngIf="conversation()!.tags && conversation()!.tags.length > 0">
                <app-tag
                  *ngFor="let tag of conversation()!.tags"
                  [label]="tag"
                  [removable]="false"
                ></app-tag>
              </div>
            </div>
            <div class="contact-status">
              <span class="status-indicator" [class.online]="conversation()!.isOnline">
                {{ conversation()!.isOnline ? 'Online' : 'Offline' }}
              </span>
            </div>
          </div>
        </div>
        <div class="chat-actions">
          <button class="btn-icon" title="More options" (click)="onMoreClick()">
            <span class="more-icon">⋯</span>
          </button>
        </div>
      </div>

      <!-- Chat Messages Area -->
      <div class="messages-container" #messagesContainer>
        <div
          *ngFor="let messageGroup of messageGroups(); trackBy: trackByMessageGroup"
          class="message-group"
        >
          <div class="message-date-divider" *ngIf="messageGroup.showDate">
            <span>{{ formatDate(messageGroup.date) }}</span>
          </div>
          <div
            *ngFor="let msg of messageGroup.messages; trackBy: trackByMessageId"
            class="message-wrapper"
            [class.own]="msg.senderType === 'agent'"
          >
            <div class="message-bubble">
              <div class="message-content">
                <!-- Text Message -->
                <div *ngIf="msg.type === 'text'" class="message-text">
                  {{ msg.content }}
                </div>
                <!-- Image Message -->
                <div *ngIf="msg.type === 'image'" class="message-media">
                  <img [src]="msg.mediaUrl" [alt]="msg.content" />
                </div>
                <!-- Document Message -->
                <div *ngIf="msg.type === 'document'" class="message-document">
                  <div class="document-icon">📄</div>
                  <div class="document-info">
                    <div class="document-name">{{ msg.fileName }}</div>
                    <div class="document-size" *ngIf="msg.fileSize">
                      {{ formatFileSize(msg.fileSize) }}
                    </div>
                  </div>
                </div>
              </div>
              <div class="message-meta">
                <span class="message-time">{{ formatMessageTime(msg.timestamp) }}</span>
                <span *ngIf="msg.senderType === 'agent'" class="message-status">
                  {{ getStatusIcon(msg.status) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Message Composer -->
      <div class="composer">
        <div class="composer-toolbar">
          <button class="btn-icon" title="Emoji" (click)="onEmojiClick()">
            😊
          </button>
          <button class="btn-icon" title="Attach file" (click)="onAttachmentClick()">
            📎
          </button>
        </div>
        <textarea
          [(ngModel)]="messageText"
          (keydown.enter)="onEnterKey($event)"
          (input)="onMessageInput()"
          placeholder="Type a message..."
          class="message-input"
          rows="2"
          #messageTextarea
        ></textarea>
        <div class="composer-footer">
          <button
            class="btn-send"
            [class.disabled]="!canSend()"
            [disabled]="!canSend()"
            (click)="onSendClick()"
          >
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <ng-template #emptyState>
      <div class="empty-chat">
        <div class="empty-chat-content">
          <div class="empty-icon">💬</div>
          <h3>Select a conversation</h3>
          <p>Choose a conversation from the list to start chatting</p>
        </div>
      </div>
    </ng-template>
  `,
  styles: [`
    .chat-window {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: #FFF9F5;
      min-height: 0;
    }

    /* Chat Header */
    .chat-header {
      padding: 18px 24px;
      background: #FFFFFF;
      border-bottom: 1px solid rgba(58, 31, 15, 0.08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
    }

    .chat-contact-info {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 1;
    }

    .contact-details {
      flex: 1;
      min-width: 0;
    }

    .contact-name-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 6px;
      flex-wrap: wrap;
    }

    .contact-name {
      font-size: 17px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0;
      white-space: nowrap;
      letter-spacing: -0.3px;
    }

    .tags-container {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      align-items: center;
    }

    .contact-status {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .status-indicator {
      font-size: 12px;
      color: #845236;
      font-weight: 500;
    }

    .status-indicator.online {
      color: #10B981;
    }

    .status-indicator.online::before {
      content: '●';
      margin-right: 4px;
      color: #10B981;
    }

    .chat-actions {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .btn-icon {
      width: 38px;
      height: 38px;
      border: none;
      background: transparent;
      border-radius: 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      color: #845236;
      font-size: 20px;
    }

    .btn-icon:hover {
      background: rgba(58, 31, 15, 0.08);
      color: #FF6B35;
      transform: scale(1.05);
    }

    .btn-icon:active {
      transform: scale(0.95);
    }

    .more-icon {
      font-size: 20px;
      line-height: 1;
    }

    /* Messages Container */
    .messages-container {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 24px 28px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
    }

    .messages-container::-webkit-scrollbar {
      width: 6px;
    }

    .messages-container::-webkit-scrollbar-track {
      background: transparent;
    }

    .messages-container::-webkit-scrollbar-thumb {
      background: rgba(58, 31, 15, 0.2);
      border-radius: 10px;
    }

    .messages-container::-webkit-scrollbar-thumb:hover {
      background: rgba(58, 31, 15, 0.3);
    }

    .message-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 8px;
    }

    .message-date-divider {
      text-align: center;
      margin: 20px 0 16px 0;
      position: relative;
    }

    .message-date-divider::before {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 1px;
      background: rgba(58, 31, 15, 0.12);
    }

    .message-date-divider span {
      background: #FFF9F5;
      padding: 6px 16px;
      font-size: 12px;
      color: #845236;
      font-weight: 600;
      position: relative;
      z-index: 1;
      border-radius: 12px;
      border: 1px solid rgba(58, 31, 15, 0.08);
    }

    .message-wrapper {
      display: flex;
      margin-bottom: 8px;
      align-items: flex-end;
    }

    .message-wrapper.own {
      justify-content: flex-end;
    }

    .message-wrapper:not(.own) {
      justify-content: flex-start;
    }

    .message-bubble {
      max-width: 65%;
      min-width: 100px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .message-wrapper.own .message-bubble {
      align-items: flex-end;
    }

    .message-wrapper:not(.own) .message-bubble {
      align-items: flex-start;
    }

    .message-content {
      border-radius: 16px;
      padding: 12px 16px;
      word-wrap: break-word;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
      line-height: 1.5;
      transition: all 0.2s ease;
    }

    .message-wrapper:not(.own) .message-content {
      background: #FFFFFF;
      border: 1px solid rgba(58, 31, 15, 0.1);
      border-bottom-left-radius: 6px;
      color: #3A1F0F;
    }

    .message-wrapper:not(.own) .message-content:hover {
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
    }

    .message-wrapper.own .message-content {
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      color: #FFFFFF;
      border-bottom-right-radius: 6px;
      box-shadow: 0 2px 6px rgba(255, 107, 53, 0.25);
    }

    .message-wrapper.own .message-content:hover {
      box-shadow: 0 3px 10px rgba(255, 107, 53, 0.35);
    }

    .message-text {
      font-size: 14px;
      line-height: 1.6;
      color: inherit;
      word-break: break-word;
      white-space: pre-wrap;
    }

    .message-media {
      margin: -10px -14px;
      border-radius: 18px;
      overflow: hidden;
    }

    .message-media img {
      width: 100%;
      max-width: 300px;
      height: auto;
      display: block;
    }

    .message-document {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .document-icon {
      font-size: 24px;
      flex-shrink: 0;
    }

    .document-info {
      flex: 1;
      min-width: 0;
    }

    .document-name {
      font-size: 14px;
      font-weight: 500;
      color: inherit;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .document-size {
      font-size: 12px;
      opacity: 0.8;
      margin-top: 2px;
    }

    .message-meta {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      padding: 4px 6px 0 6px;
      opacity: 0.75;
      transition: opacity 0.2s ease;
    }

    .message-bubble:hover .message-meta {
      opacity: 1;
    }

    .message-time {
      color: #845236;
    }

    .message-wrapper.own .message-time {
      color: rgba(255, 255, 255, 0.8);
    }

    .message-status {
      color: inherit;
      font-size: 12px;
    }

    /* Message Composer */
    .composer {
      background: #FFFFFF;
      border-top: 1px solid rgba(58, 31, 15, 0.08);
      padding: 16px 20px;
      flex-shrink: 0;
      box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.04);
    }

    .composer-toolbar {
      display: flex;
      gap: 6px;
      margin-bottom: 10px;
    }

    .message-input {
      width: 100%;
      padding: 12px 18px;
      border: 2px solid rgba(58, 31, 15, 0.12);
      border-radius: 24px;
      font-size: 14px;
      font-family: inherit;
      resize: none;
      background: #FFFFFF;
      color: #3A1F0F;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      min-height: 48px;
      max-height: 120px;
      line-height: 1.5;
    }

    .message-input:focus {
      outline: none;
      border-color: #FF6B35;
      box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.12), 0 2px 8px rgba(255, 107, 53, 0.15);
    }

    .message-input::placeholder {
      color: #A67C52;
    }

    .composer-footer {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      margin-top: 10px;
    }

    .btn-send {
      padding: 11px 28px;
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      color: #FFFFFF;
      border: none;
      border-radius: 24px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.3);
      font-family: inherit;
      letter-spacing: 0.3px;
    }

    .btn-send:hover:not(.disabled) {
      box-shadow: 0 4px 14px rgba(255, 107, 53, 0.4);
      transform: translateY(-2px);
      background: linear-gradient(135deg, #FF7A45 0%, #FF9C5A 100%);
    }

    .btn-send:active:not(.disabled) {
      transform: translateY(0) scale(0.97);
      box-shadow: 0 1px 4px rgba(255, 107, 53, 0.3);
    }

    .btn-send.disabled {
      opacity: 0.5;
      cursor: not-allowed;
      box-shadow: none;
    }

    /* Empty State */
    .empty-chat {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FFF9F5;
    }

    .empty-chat-content {
      text-align: center;
      padding: 40px;
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 16px;
      opacity: 0.6;
    }

    .empty-chat-content h3 {
      font-size: 20px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0 0 8px 0;
    }

    .empty-chat-content p {
      font-size: 14px;
      color: #845236;
      margin: 0;
    }

  `]
})
export class ChatWindowComponent implements OnInit, AfterViewChecked {
  @Input({ required: true }) conversation!: Signal<Conversation | null>;
  @Input({ required: true }) messages!: Signal<InboxMessage[]>;
  @Output() sendMessage = new EventEmitter<string>();
  @Output() emojiClick = new EventEmitter<void>();
  @Output() attachmentClick = new EventEmitter<void>();
  @Output() moreClick = new EventEmitter<void>();

  @ViewChild('messagesContainer') messagesContainer!: ElementRef;
  @ViewChild('messageTextarea') messageTextarea!: ElementRef;

  messageText = '';
  private shouldScroll = false;

  messageGroups = computed(() => {
    const msgs = this.messages();
    if (msgs.length === 0) return [];

    const groups: Array<{
      date: Date;
      showDate: boolean;
      messages: InboxMessage[];
    }> = [];

    let currentGroup: typeof groups[0] | null = null;
    let lastDate: string | null = null;

    msgs.forEach((msg, index) => {
      const msgDate = this.getDateString(msg.timestamp);
      const showDate = msgDate !== lastDate;

      if (showDate || !currentGroup) {
        currentGroup = {
          date: msg.timestamp,
          showDate: true,
          messages: [msg]
        };
        groups.push(currentGroup);
        lastDate = msgDate;
      } else {
        currentGroup.messages.push(msg);
      }
    });

    return groups;
  });

  canSend = computed(() => {
    return this.messageText.trim().length > 0;
  });

  ngOnInit(): void {
    // Component initialization
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  onSendClick(): void {
    if (!this.canSend()) return;
    this.sendMessage.emit(this.messageText.trim());
    this.messageText = '';
    this.shouldScroll = true;
  }

  onEnterKey(event: Event): void {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key === 'Enter' && !keyboardEvent.shiftKey) {
      keyboardEvent.preventDefault();
      this.onSendClick();
    }
  }

  onMessageInput(): void {
    // Auto-resize textarea
    const textarea = this.messageTextarea?.nativeElement;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    }
  }

  onEmojiClick(): void {
    this.emojiClick.emit();
  }

  onAttachmentClick(): void {
    this.attachmentClick.emit();
  }

  onMoreClick(): void {
    this.moreClick.emit();
  }

  scrollToBottom(): void {
    if (this.messagesContainer) {
      const container = this.messagesContainer.nativeElement;
      container.scrollTop = container.scrollHeight;
    }
  }

  formatMessageTime(date: Date): string {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  }

  formatDate(date: Date): string {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const dateStr = date.toDateString();
    const todayStr = today.toDateString();
    const yesterdayStr = yesterday.toDateString();

    if (dateStr === todayStr) {
      return 'Today';
    } else if (dateStr === yesterdayStr) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined });
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'sent': return '✓';
      case 'delivered': return '✓✓';
      case 'read': return '✓✓';
      case 'sending': return '⏳';
      case 'failed': return '✕';
      default: return '';
    }
  }

  getDateString(date: Date): string {
    return date.toDateString();
  }

  trackByMessageGroup(index: number, group: any): string {
    return group.date.getTime().toString();
  }

  trackByMessageId(index: number, msg: InboxMessage): string {
    return msg.id;
  }
}

