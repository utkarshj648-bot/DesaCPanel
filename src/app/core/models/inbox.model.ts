export interface Conversation {
  id: string;
  contactId: string;
  contactName: string;
  contactPhone: string;
  contactAvatar?: string;
  lastMessage?: string;
  lastMessageTime: Date;
  unreadCount: number;
  status: 'open' | 'closed' | 'pending';
  assignedTo?: string;
  assignedToName?: string;
  labels: string[];
  isTyping?: boolean;
  isPinned?: boolean;
  tags: string[];
  isOnline?: boolean;
}

export interface InboxMessage {
  id: string;
  conversationId: string;
  type: 'text' | 'image' | 'video' | 'audio' | 'document' | 'location' | 'sticker' | 'template';
  content: string;
  senderId: string;
  senderName: string;
  senderType: 'user' | 'agent' | 'system';
  timestamp: Date;
  status: 'sending' | 'sent' | 'delivered' | 'read' | 'failed';
  mediaUrl?: string;
  fileName?: string;
  fileSize?: number;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  templateId?: string;
  quickReplies?: string[];
  isInternalNote?: boolean;
  variables?: Record<string, string>;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  city?: string;
  country?: string;
  tags: string[];
  attributes: Record<string, any>;
  notes?: string;
  createdAt: Date;
  lastContacted?: Date;
  isBlocked?: boolean;
  customFields: Record<string, any>;
}

export interface ConversationUpdate {
  conversationId: string;
  type: 'new_message' | 'status_change' | 'assignment' | 'tag_added' | 'tag_removed';
  data: any;
}

