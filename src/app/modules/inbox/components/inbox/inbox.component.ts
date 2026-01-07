import { Component, OnInit, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MainLayoutComponent } from '../../../../shared/components/main-layout/main-layout.component';
import { AvatarComponent } from '../../../../shared/components/avatar/avatar.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { TagComponent } from '../../../../shared/components/tag/tag.component';
import { ChatWindowComponent } from '../chat-window/chat-window.component';
import { InboxStore } from '../../services/inbox.store';
import { Conversation, InboxMessage } from '../../../../core/models/inbox.model';

@Component({
  selector: 'app-inbox',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MainLayoutComponent,
    AvatarComponent,
    BadgeComponent,
    TagComponent,
    ChatWindowComponent
  ],
  template: `
    <app-main-layout>
      <div class="inbox-container">
        <!-- Left Panel: Conversations List -->
        <aside class="conversations-panel">
          <div class="panel-header">
            <h2>Conversations</h2>
            <button class="btn-icon" title="New Conversation">+</button>
          </div>

          <div class="search-bar">
            <input
              type="text"
              [(ngModel)]="searchTerm"
              (ngModelChange)="onSearch()"
              placeholder="Search conversations..."
              class="search-input"
            />
          </div>

          <div class="filters">
            <button
              *ngFor="let filter of filterOptions"
              [class.active]="activeFilter() === filter.value"
              (click)="setFilter(filter.value)"
              class="filter-btn"
            >
              {{ filter.label }}
              <app-badge *ngIf="filter.count > 0" variant="primary">
                {{ filter.count }}
              </app-badge>
            </button>
          </div>

          <div class="conversations-list">
            <div
              *ngFor="let conv of conversations(); trackBy: trackByConversationId"
              [class.active]="selectedConversationId() === conv.id"
              (click)="selectConversation(conv.id)"
              class="conversation-item"
            >
              <app-avatar
                [name]="conv.contactName"
                [avatarUrl]="conv.contactAvatar"
                size="md"
                [showStatus]="true"
                [isOnline]="conv.isOnline ?? false"
              ></app-avatar>
              <div class="conv-content">
                <div class="conv-header">
                  <span class="conv-name">{{ conv.contactName }}</span>
                  <span class="conv-time">{{ formatTime(conv.lastMessageTime) }}</span>
                </div>
                <div class="conv-footer">
                  <span class="conv-preview">{{ conv.lastMessage || 'No messages' }}</span>
                  <app-badge *ngIf="conv.unreadCount > 0" variant="primary">
                    {{ conv.unreadCount }}
                  </app-badge>
                </div>
              </div>
            </div>
            <div *ngIf="conversations().length === 0" class="empty-state">
              <div class="empty-icon">💬</div>
              <p>No conversations found</p>
            </div>
          </div>
        </aside>

        <!-- Center Panel: Chat Window -->
        <main class="chat-panel">
          <app-chat-window
            [conversation]="selectedConversation"
            [messages]="messages"
            (sendMessage)="onSendMessage($event)"
            (emojiClick)="onEmojiClick()"
            (attachmentClick)="onAttachmentClick()"
            (moreClick)="onMoreClick()"
          ></app-chat-window>
        </main>

        <!-- Right Panel: Contact Details -->
        <aside class="contact-panel" *ngIf="selectedConversation() && selectedContact(); else emptyContactPanel">
          <div class="panel-header">
            <h3>Contact Details</h3>
            <button class="btn-icon" (click)="closeContactPanel()">✕</button>
          </div>

          <div class="contact-profile">
            <app-avatar
              [name]="selectedContact()!.name"
              [avatarUrl]="selectedContact()!.avatar"
              size="xl"
            ></app-avatar>
            <h3>{{ selectedContact()!.name }}</h3>
            <p class="contact-phone">{{ selectedContact()!.phone }}</p>
          </div>

          <div class="contact-section">
            <h4>Attributes</h4>
            <div class="attribute-list">
              <div class="attribute-item" *ngIf="selectedContact()!.email">
                <span class="attr-label">Email:</span>
                <span class="attr-value">{{ selectedContact()!.email }}</span>
              </div>
              <div class="attribute-item" *ngIf="selectedContact()!.city">
                <span class="attr-label">City:</span>
                <span class="attr-value">{{ selectedContact()!.city }}</span>
              </div>
            </div>
          </div>

          <div class="contact-section">
            <h4>Tags</h4>
            <div class="tags-list">
              <app-tag
                *ngFor="let tag of selectedContact()!.tags"
                [label]="tag"
                [removable]="true"
              ></app-tag>
              <button class="btn-add-tag">+ Add Tag</button>
            </div>
          </div>

          <div class="contact-section">
            <h4>Timeline</h4>
            <div class="timeline">
              <div *ngFor="let event of timelineEvents()" class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                  <div class="timeline-title">{{ event.title }}</div>
                  <div class="timeline-time">{{ formatTime(event.time) }}</div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <ng-template #emptyContactPanel>
          <div class="empty-contact-panel">
            <div class="empty-contact-content">
              <div class="empty-icon">👤</div>
              <h3>Select a conversation</h3>
              <p>Choose a conversation from the list to view contact details</p>
            </div>
          </div>
        </ng-template>
      </div>
    </app-main-layout>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .inbox-container {
      display: flex;
      height: calc(100vh - 160px);
      min-height: 600px;
      background: var(--bg-card-dark);
      border-radius: var(--radius-2xl);
      overflow: hidden;
      box-shadow: var(--shadow-elevated);
      color: var(--text-on-dark);
    }

    .conversations-panel {
      width: 320px;
      border-right: 1px solid rgba(58, 31, 15, 0.1);
      display: flex;
      flex-direction: column;
      background: linear-gradient(180deg, #5C3D2E 0%, #8B5A3C 50%, #A67C52 100%);
      box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
    }

    .panel-header {
      padding: 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      background: transparent;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .panel-header h2 {
      font-size: 20px;
      font-weight: 700;
      margin: 0;
      color: #FFFFFF;
      font-family: var(--font-heading);
    }

    .panel-header .btn-icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #FFFFFF;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all var(--transition-base);
    }

    .panel-header .btn-icon:hover {
      background: rgba(255, 107, 53, 0.3);
      border-color: rgba(255, 107, 53, 0.5);
    }

    .search-bar {
      padding: 16px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      background: transparent;
    }

    .search-input {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      font-size: 14px;
      font-family: var(--font-primary);
      color: #FFFFFF;
      background: rgba(139, 90, 60, 0.6);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      transition: all var(--transition-base);
      backdrop-filter: blur(10px);
    }

    .search-input:focus {
      outline: none;
      border-color: rgba(255, 255, 255, 0.4);
      background: rgba(166, 124, 82, 0.7);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    }

    .search-input::placeholder {
      color: rgba(255, 255, 255, 0.7);
    }

    .filters {
      padding: 12px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      flex-direction: column;
      gap: 6px;
      background: transparent;
    }

    .filter-btn {
      padding: 10px 16px;
      border: 2px solid rgba(255, 255, 255, 0.25);
      background: rgba(139, 90, 60, 0.7);
      text-align: left;
      cursor: pointer;
      border-radius: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
      font-weight: 600;
      color: #FFFFFF;
      transition: all var(--transition-base);
      font-family: var(--font-primary);
      backdrop-filter: blur(10px);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    .filter-btn:hover {
      background: rgba(166, 124, 82, 0.8);
      border-color: rgba(255, 255, 255, 0.4);
      transform: translateX(4px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    }

    .filter-btn.active {
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      color: #FFFFFF;
      font-weight: 600;
      border-color: rgba(255, 255, 255, 0.5);
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.2);
    }

    .conversations-list {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      background: transparent;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
    }

    .conversations-list::-webkit-scrollbar {
      width: 6px;
    }

    .conversations-list::-webkit-scrollbar-track {
      background: transparent;
    }

    .conversations-list::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 10px;
    }

    .conversations-list::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 107, 53, 0.5);
    }

    .conversation-item {
      padding: 14px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      gap: 12px;
      cursor: pointer;
      transition: all var(--transition-base);
      background: transparent;
      position: relative;
    }

    .conversation-item::after {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: var(--accent-primary);
      transform: scaleY(0);
      transition: transform var(--transition-base);
    }

    .conversation-item:hover {
      background: rgba(166, 124, 82, 0.6);
      border-color: rgba(255, 255, 255, 0.2);
    }

    .conversation-item:hover::after {
      transform: scaleY(1);
    }

    .conversation-item.active {
      background: rgba(255, 255, 255, 0.15);
      border-left: 3px solid #FF6B35;
    }

    .conversation-item.active::after {
      transform: scaleY(1);
    }

    .conv-content {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .conv-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }

    .conv-name {
      font-weight: 600;
      font-size: 15px;
      color: #FFFFFF;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
      font-family: var(--font-primary);
    }

    .conv-time {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.8);
      white-space: nowrap;
      flex-shrink: 0;
      font-weight: 500;
    }

    .conv-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }

    .conv-preview {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.9);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
      line-height: 1.4;
    }

    .empty-state {
      padding: 60px 20px;
      text-align: center;
      color: rgba(255, 255, 255, 0.8);
    }

    .empty-state .empty-icon {
      font-size: 48px;
      margin-bottom: 12px;
      opacity: 0.6;
    }

    .empty-state p {
      font-size: 14px;
      margin: 0;
      color: rgba(255, 255, 255, 0.8);
    }

    .chat-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: var(--bg-secondary);
    }

    .chat-header {
      padding: 16px 20px;
      background: #FFFFFF;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .chat-contact {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
    }

    .contact-name {
      font-weight: 600;
      color: #3A1F0F;
      font-size: 16px;
    }

    .contact-status {
      font-size: 12px;
      color: #845236;
    }

    .chat-actions {
      display: flex;
      gap: 8px;
    }

    .messages-container {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .message-wrapper {
      display: flex;
    }

    .message-wrapper.own {
      justify-content: flex-end;
    }

    .message {
      max-width: 70%;
      background: #FFFFFF;
      border-radius: 12px;
      padding: 12px 16px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
      color: #3A1F0F;
    }

    .message-wrapper.own .message {
      background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
      color: #FFFFFF;
    }

    .message-content {
      margin-bottom: 4px;
    }

    .message-media img {
      max-width: 100%;
      border-radius: 8px;
    }

    .message-meta {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      font-size: 11px;
      opacity: 0.7;
    }

    .composer {
      background: #FFFFFF;
      border-top: 1px solid rgba(58, 31, 15, 0.1);
      padding: 16px;
    }

    .composer-toolbar {
      display: flex;
      gap: 8px;
      margin-bottom: 8px;
    }

    .message-input {
      width: 100%;
      padding: var(--space-3);
      border: 1px solid rgba(58, 31, 15, 0.15);
      border-radius: var(--radius-lg);
      font-size: var(--text-sm);
      font-family: inherit;
      resize: none;
      background: #FFFFFF;
      color: #3A1F0F;
      
      &::placeholder {
        color: #A67C52;
      }
    }

    .composer-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 8px;
    }

    .contact-panel {
      width: 320px;
      border-left: 1px solid rgba(58, 31, 15, 0.1);
      background: #FFFFFF;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
    }

    .empty-contact-panel {
      width: 320px;
      border-left: 1px solid rgba(58, 31, 15, 0.1);
      background: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }

    .empty-contact-content {
      text-align: center;
      padding: 40px 20px;
      color: #845236;
    }

    .empty-contact-content .empty-icon {
      font-size: 64px;
      margin-bottom: 16px;
      opacity: 0.6;
    }

    .empty-contact-content h3 {
      font-size: 18px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0 0 8px 0;
    }

    .empty-contact-content p {
      font-size: 14px;
      color: #845236;
      margin: 0;
    }

    .contact-profile {
      padding: 24px 20px;
      text-align: center;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
    }

    .contact-profile h3 {
      margin: 16px 0 4px 0;
      font-size: 20px;
      font-weight: 600;
      color: #3A1F0F;
    }

    .contact-phone {
      color: #845236;
      font-size: 14px;
      margin: 0;
    }

    .contact-section {
      padding: 20px;
      border-bottom: 1px solid rgba(58, 31, 15, 0.1);
    }

    .contact-section h4 {
      font-size: 14px;
      font-weight: 600;
      margin: 0 0 12px 0;
      text-transform: uppercase;
      color: #845236;
    }

    .attribute-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .attribute-item {
      display: flex;
      justify-content: space-between;
    }

    .attr-label {
      font-weight: 500;
      color: #845236;
    }

    .attr-value {
      color: #3A1F0F;
      font-weight: 500;
    }

    .tags-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .btn-add-tag {
      padding: 4px 12px;
      border: 1px dashed var(--border-color);
      background: transparent;
      border-radius: 16px;
      cursor: pointer;
      font-size: 12px;
    }

    .timeline {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .timeline-item {
      display: flex;
      gap: 12px;
    }

    .timeline-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--primary-500);
      margin-top: 6px;
      flex-shrink: 0;
    }

    .timeline-content {
      flex: 1;
    }

    .timeline-title {
      font-size: 14px;
      color: #3A1F0F;
      margin-bottom: 4px;
      font-weight: 500;
    }

    .timeline-time {
      font-size: 12px;
      color: #845236;
    }


    .empty-state {
      padding: 40px 20px;
      text-align: center;
      color: var(--text-secondary);
    }

    .empty-chat {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FFF9F5;
      min-height: 100%;
    }

    .empty-chat-content {
      text-align: center;
      padding: 40px 20px;
      max-width: 400px;
    }

    .empty-chat-content .empty-icon {
      font-size: 72px;
      margin-bottom: 20px;
      opacity: 0.6;
      filter: grayscale(0.3);
    }

    .empty-chat-content h3 {
      font-size: 22px;
      font-weight: 600;
      color: #3A1F0F;
      margin: 0 0 12px 0;
      letter-spacing: -0.3px;
    }

    .empty-chat-content p {
      font-size: 15px;
      color: #845236;
      margin: 0;
      line-height: 1.6;
    }
  `]
})
export class InboxComponent implements OnInit {
  searchTerm = '';
  activeFilter = signal<'all' | 'unassigned' | 'assigned' | 'closed'>('all');
  selectedConversationId = signal<string | null>(null);

  conversations = computed(() => this.store.conversations());
  selectedConversation = computed(() => this.store.selectedConversation());
  messages = computed(() => this.store.selectedMessages());
  selectedContact = computed(() => this.store.selectedContact());

  filterOptions = [
    { label: 'All', value: 'all' as const, count: 0 },
    { label: 'Unassigned', value: 'unassigned' as const, count: 5 },
    { label: 'Assigned to me', value: 'assigned' as const, count: 12 },
    { label: 'Closed', value: 'closed' as const, count: 3 }
  ];

  trackByConversationId(index: number, conv: Conversation): string {
    return conv.id;
  }

  constructor(private store: InboxStore) {
    // Initialize with mock data
    this.initializeMockData();
  }

  ngOnInit(): void {
    // Load conversations
  }

  initializeMockData(): void {
    const mockConversations: Conversation[] = [
      {
        id: '1',
        contactId: 'c1',
        contactName: 'Sarah Johnson',
        contactPhone: '+1234567890',
        lastMessage: 'Thank you for your help!',
        lastMessageTime: new Date(Date.now() - 5 * 60000),
        unreadCount: 2,
        status: 'open',
        assignedTo: 'user1',
        assignedToName: 'John Doe',
        labels: [],
        tags: ['vip', 'support']
      },
      {
        id: '2',
        contactId: 'c2',
        contactName: 'Michael Chen',
        contactPhone: '+1234567891',
        lastMessage: 'When will my order arrive?',
        lastMessageTime: new Date(Date.now() - 15 * 60000),
        unreadCount: 0,
        status: 'open',
        labels: [],
        tags: ['order'],
        isOnline: false
      },
      {
        id: '3',
        contactId: 'c3',
        contactName: 'Emily Davis',
        contactPhone: '+1234567892',
        lastMessage: 'I have a question about my subscription',
        lastMessageTime: new Date(Date.now() - 30 * 60000),
        unreadCount: 1,
        status: 'open',
        labels: [],
        tags: ['subscription'],
        isOnline: true
      },
      {
        id: '4',
        contactId: 'c4',
        contactName: 'David Wilson',
        contactPhone: '+1234567893',
        lastMessage: 'Can you help me with the refund process?',
        lastMessageTime: new Date(Date.now() - 45 * 60000),
        unreadCount: 0,
        status: 'open',
        assignedTo: 'user1',
        assignedToName: 'John Doe',
        labels: [],
        tags: ['refund'],
        isOnline: false
      },
      {
        id: '5',
        contactId: 'c5',
        contactName: 'Lisa Anderson',
        contactPhone: '+1234567894',
        lastMessage: 'Great service, thank you!',
        lastMessageTime: new Date(Date.now() - 2 * 60 * 60000),
        unreadCount: 0,
        status: 'closed',
        labels: [],
        tags: ['satisfied'],
        isOnline: true
      },
      {
        id: '6',
        contactId: 'c6',
        contactName: 'Robert Brown',
        contactPhone: '+1234567895',
        lastMessage: 'I need to update my payment method',
        lastMessageTime: new Date(Date.now() - 3 * 60 * 60000),
        unreadCount: 3,
        status: 'open',
        labels: [],
        tags: ['payment'],
        isOnline: false
      },
      {
        id: '7',
        contactId: 'c7',
        contactName: 'Jennifer Martinez',
        contactPhone: '+1234567896',
        lastMessage: 'When is the next delivery scheduled?',
        lastMessageTime: new Date(Date.now() - 4 * 60 * 60000),
        unreadCount: 0,
        status: 'open',
        assignedTo: 'user1',
        assignedToName: 'John Doe',
        labels: [],
        tags: ['delivery'],
        isOnline: true
      },
      {
        id: '8',
        contactId: 'c8',
        contactName: 'James Taylor',
        contactPhone: '+1234567897',
        lastMessage: 'The product arrived damaged',
        lastMessageTime: new Date(Date.now() - 5 * 60 * 60000),
        unreadCount: 1,
        status: 'open',
        labels: [],
        tags: ['issue', 'urgent'],
        isOnline: false
      },
      {
        id: '9',
        contactId: 'c9',
        contactName: 'Maria Garcia',
        contactPhone: '+1234567898',
        lastMessage: 'I want to cancel my order',
        lastMessageTime: new Date(Date.now() - 6 * 60 * 60000),
        unreadCount: 0,
        status: 'open',
        labels: [],
        tags: ['cancellation'],
        isOnline: true
      },
      {
        id: '10',
        contactId: 'c10',
        contactName: 'William Lee',
        contactPhone: '+1234567899',
        lastMessage: 'Can I get a discount code?',
        lastMessageTime: new Date(Date.now() - 1 * 24 * 60 * 60000),
        unreadCount: 2,
        status: 'open',
        labels: [],
        tags: ['discount'],
        isOnline: false
      }
    ];

    this.store.setConversations(mockConversations);

    // Mock messages
    const mockMessages: InboxMessage[] = [
      {
        id: 'm1',
        conversationId: '1',
        type: 'text',
        content: 'Hello, I need help with my order',
        senderId: 'c1',
        senderName: 'Sarah Johnson',
        senderType: 'user',
        timestamp: new Date(Date.now() - 30 * 60000),
        status: 'read'
      },
      {
        id: 'm2',
        conversationId: '1',
        type: 'text',
        content: 'Sure, I can help you with that. What is your order number?',
        senderId: 'agent1',
        senderName: 'John Doe',
        senderType: 'agent',
        timestamp: new Date(Date.now() - 25 * 60000),
        status: 'read'
      },
      {
        id: 'm3',
        conversationId: '1',
        type: 'text',
        content: 'Thank you for your help!',
        senderId: 'c1',
        senderName: 'Sarah Johnson',
        senderType: 'user',
        timestamp: new Date(Date.now() - 5 * 60000),
        status: 'read'
      }
    ];

    // Set messages for all conversations
    this.store.setMessages('1', mockMessages);
    
    // Add messages for other conversations
    this.store.setMessages('2', [
      {
        id: 'm4',
        conversationId: '2',
        type: 'text',
        content: 'When will my order arrive?',
        senderId: 'c2',
        senderName: 'Michael Chen',
        senderType: 'user',
        timestamp: new Date(Date.now() - 15 * 60000),
        status: 'read'
      },
      {
        id: 'm5',
        conversationId: '2',
        type: 'text',
        content: 'Your order is scheduled to arrive tomorrow by 5 PM.',
        senderId: 'agent1',
        senderName: 'John Doe',
        senderType: 'agent',
        timestamp: new Date(Date.now() - 10 * 60000),
        status: 'read'
      }
    ]);

    this.store.setMessages('3', [
      {
        id: 'm6',
        conversationId: '3',
        type: 'text',
        content: 'I have a question about my subscription',
        senderId: 'c3',
        senderName: 'Emily Davis',
        senderType: 'user',
        timestamp: new Date(Date.now() - 30 * 60000),
        status: 'read'
      }
    ]);

    this.store.setMessages('4', [
      {
        id: 'm7',
        conversationId: '4',
        type: 'text',
        content: 'Can you help me with the refund process?',
        senderId: 'c4',
        senderName: 'David Wilson',
        senderType: 'user',
        timestamp: new Date(Date.now() - 45 * 60000),
        status: 'read'
      },
      {
        id: 'm8',
        conversationId: '4',
        type: 'text',
        content: 'I\'ll process your refund request right away.',
        senderId: 'agent1',
        senderName: 'John Doe',
        senderType: 'agent',
        timestamp: new Date(Date.now() - 40 * 60000),
        status: 'read'
      }
    ]);

    this.store.setMessages('5', [
      {
        id: 'm9',
        conversationId: '5',
        type: 'text',
        content: 'Great service, thank you!',
        senderId: 'c5',
        senderName: 'Lisa Anderson',
        senderType: 'user',
        timestamp: new Date(Date.now() - 2 * 60 * 60000),
        status: 'read'
      }
    ]);

    this.store.setMessages('6', [
      {
        id: 'm10',
        conversationId: '6',
        type: 'text',
        content: 'I need to update my payment method',
        senderId: 'c6',
        senderName: 'Robert Brown',
        senderType: 'user',
        timestamp: new Date(Date.now() - 3 * 60 * 60000),
        status: 'read'
      }
    ]);

    this.store.setMessages('7', [
      {
        id: 'm11',
        conversationId: '7',
        type: 'text',
        content: 'When is the next delivery scheduled?',
        senderId: 'c7',
        senderName: 'Jennifer Martinez',
        senderType: 'user',
        timestamp: new Date(Date.now() - 4 * 60 * 60000),
        status: 'read'
      }
    ]);

    this.store.setMessages('8', [
      {
        id: 'm12',
        conversationId: '8',
        type: 'text',
        content: 'The product arrived damaged',
        senderId: 'c8',
        senderName: 'James Taylor',
        senderType: 'user',
        timestamp: new Date(Date.now() - 5 * 60 * 60000),
        status: 'read'
      }
    ]);

    this.store.setMessages('9', [
      {
        id: 'm13',
        conversationId: '9',
        type: 'text',
        content: 'I want to cancel my order',
        senderId: 'c9',
        senderName: 'Maria Garcia',
        senderType: 'user',
        timestamp: new Date(Date.now() - 6 * 60 * 60000),
        status: 'read'
      }
    ]);

    this.store.setMessages('10', [
      {
        id: 'm14',
        conversationId: '10',
        type: 'text',
        content: 'Can I get a discount code?',
        senderId: 'c10',
        senderName: 'William Lee',
        senderType: 'user',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60000),
        status: 'read'
      }
    ]);

    // Mock contacts for all conversations
    const mockContacts = [
      {
        id: 'c1',
        name: 'Sarah Johnson',
        phone: '+1234567890',
        email: 'sarah@example.com',
        city: 'New York',
        tags: ['vip', 'support'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      },
      {
        id: 'c2',
        name: 'Michael Chen',
        phone: '+1234567891',
        email: 'michael@example.com',
        city: 'San Francisco',
        tags: ['order'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      },
      {
        id: 'c3',
        name: 'Emily Davis',
        phone: '+1234567892',
        email: 'emily@example.com',
        city: 'Los Angeles',
        tags: ['subscription'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      },
      {
        id: 'c4',
        name: 'David Wilson',
        phone: '+1234567893',
        email: 'david@example.com',
        city: 'Chicago',
        tags: ['refund'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      },
      {
        id: 'c5',
        name: 'Lisa Anderson',
        phone: '+1234567894',
        email: 'lisa@example.com',
        city: 'Miami',
        tags: ['satisfied'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      },
      {
        id: 'c6',
        name: 'Robert Brown',
        phone: '+1234567895',
        email: 'robert@example.com',
        city: 'Seattle',
        tags: ['payment'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      },
      {
        id: 'c7',
        name: 'Jennifer Martinez',
        phone: '+1234567896',
        email: 'jennifer@example.com',
        city: 'Boston',
        tags: ['delivery'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      },
      {
        id: 'c8',
        name: 'James Taylor',
        phone: '+1234567897',
        email: 'james@example.com',
        city: 'Austin',
        tags: ['issue', 'urgent'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      },
      {
        id: 'c9',
        name: 'Maria Garcia',
        phone: '+1234567898',
        email: 'maria@example.com',
        city: 'Phoenix',
        tags: ['cancellation'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      },
      {
        id: 'c10',
        name: 'William Lee',
        phone: '+1234567899',
        email: 'william@example.com',
        city: 'Denver',
        tags: ['discount'],
        attributes: {},
        createdAt: new Date(),
        customFields: {}
      }
    ];

    mockContacts.forEach(contact => {
      this.store.setContact(contact as any);
    });
  }

  onSearch(): void {
    this.store.setSearchTerm(this.searchTerm);
  }

  setFilter(filter: 'all' | 'unassigned' | 'assigned' | 'closed'): void {
    this.activeFilter.set(filter);
    this.store.setFilter(filter);
  }

  selectConversation(id: string): void {
    this.selectedConversationId.set(id);
    this.store.selectConversation(id);
  }

  formatTime(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    return `${Math.floor(hours / 24)}d`;
  }

  formatMessageTime(date: Date): string {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'sent': return '✓';
      case 'delivered': return '✓✓';
      case 'read': return '✓✓';
      default: return '';
    }
  }

  timelineEvents = signal([
    { title: 'Conversation started', time: new Date(Date.now() - 2 * 24 * 60 * 60000) },
    { title: 'Tagged as VIP', time: new Date(Date.now() - 1 * 24 * 60 * 60000) }
  ]);

  onSendMessage(text: string): void {
    if (!text.trim() || !this.selectedConversation()) return;

    const message: InboxMessage = {
      id: `m${Date.now()}`,
      conversationId: this.selectedConversation()!.id,
      type: 'text',
      content: text,
      senderId: 'agent1',
      senderName: 'John Doe',
      senderType: 'agent',
      timestamp: new Date(),
      status: 'sending'
    };

    this.store.addMessage(this.selectedConversation()!.id, message);

    // Simulate message being sent
    setTimeout(() => {
      this.store.updateMessageStatus(this.selectedConversation()!.id, message.id, 'sent');
      this.store.updateConversation(this.selectedConversation()!.id, {
        lastMessage: text,
        lastMessageTime: new Date()
      });
    }, 500);
  }

  onEmojiClick(): void {
    // TODO: Implement emoji picker
    console.log('Emoji picker clicked');
  }

  onAttachmentClick(): void {
    // TODO: Implement file attachment
    console.log('Attachment clicked');
  }

  onMoreClick(): void {
    // TODO: Implement more menu
    console.log('More menu clicked');
  }

  closeContactPanel(): void {
    // TODO: Implement close contact panel logic
    // For now, just deselect conversation
    this.selectedConversationId.set(null);
    this.store.selectConversation(null);
  }
}

