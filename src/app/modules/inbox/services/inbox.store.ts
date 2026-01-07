import { Injectable, signal, computed } from '@angular/core';
import { Conversation, InboxMessage, Contact } from '../../../core/models/inbox.model';

@Injectable({
  providedIn: 'root'
})
export class InboxStore {
  private _conversations = signal<Conversation[]>([]);
  private _messages = signal<Map<string, InboxMessage[]>>(new Map());
  private _selectedConversationId = signal<string | null>(null);
  private _contacts = signal<Map<string, Contact>>(new Map());
  private _filter = signal<'all' | 'unassigned' | 'assigned' | 'closed'>('all');
  private _searchTerm = signal('');

  conversations = computed(() => {
    let result = [...this._conversations()];
    const filter = this._filter();
    const search = this._searchTerm().toLowerCase();

    if (filter !== 'all') {
      result = result.filter(conv => {
        if (filter === 'unassigned') return !conv.assignedTo;
        if (filter === 'assigned') return !!conv.assignedTo;
        if (filter === 'closed') return conv.status === 'closed';
        return true;
      });
    }

    if (search) {
      result = result.filter(conv =>
        conv.contactName.toLowerCase().includes(search) ||
        conv.contactPhone.includes(search) ||
        conv.lastMessage?.toLowerCase().includes(search)
      );
    }

    return result.sort((a, b) =>
      b.lastMessageTime.getTime() - a.lastMessageTime.getTime()
    );
  });

  selectedConversation = computed(() => {
    const id = this._selectedConversationId();
    if (!id) return null;
    return this._conversations().find(c => c.id === id) || null;
  });

  selectedMessages = computed(() => {
    const id = this._selectedConversationId();
    if (!id) return [];
    return this._messages().get(id) || [];
  });

  selectedContact = computed(() => {
    const conv = this.selectedConversation();
    if (!conv) return null;
    return this._contacts().get(conv.contactId) || null;
  });

  setConversations(conversations: Conversation[]): void {
    this._conversations.set(conversations);
  }

  addConversation(conversation: Conversation): void {
    this._conversations.update(list => [...list, conversation]);
  }

  updateConversation(id: string, updates: Partial<Conversation>): void {
    this._conversations.update(list =>
      list.map(c => c.id === id ? { ...c, ...updates } : c)
    );
  }

  setMessages(conversationId: string, messages: InboxMessage[]): void {
    this._messages.update(map => {
      const newMap = new Map(map);
      newMap.set(conversationId, messages);
      return newMap;
    });
  }

  addMessage(conversationId: string, message: InboxMessage): void {
    this._messages.update(map => {
      const newMap = new Map(map);
      const existing = newMap.get(conversationId) || [];
      newMap.set(conversationId, [...existing, message]);
      return newMap;
    });

    // Update conversation last message
    this.updateConversation(conversationId, {
      lastMessage: message.content,
      lastMessageTime: message.timestamp
    });
  }

  selectConversation(id: string | null): void {
    this._selectedConversationId.set(id);
  }

  setFilter(filter: 'all' | 'unassigned' | 'assigned' | 'closed'): void {
    this._filter.set(filter);
  }

  setSearchTerm(term: string): void {
    this._searchTerm.set(term);
  }

  setContact(contact: Contact): void {
    this._contacts.update(map => {
      const newMap = new Map(map);
      newMap.set(contact.id, contact);
      return newMap;
    });
  }

  updateMessageStatus(conversationId: string, messageId: string, status: InboxMessage['status']): void {
    this._messages.update(map => {
      const newMap = new Map(map);
      const messages = newMap.get(conversationId) || [];
      const updated = messages.map(msg => 
        msg.id === messageId ? { ...msg, status } : msg
      );
      newMap.set(conversationId, updated);
      return newMap;
    });
  }
}

