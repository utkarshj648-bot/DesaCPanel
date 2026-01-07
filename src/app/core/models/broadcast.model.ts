export interface Broadcast {
  id: string;
  name: string;
  templateId: string;
  templateName: string;
  audience: BroadcastAudience;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed';
  scheduledAt?: Date;
  sentAt?: Date;
  createdAt: Date;
  createdBy: string;
  analytics?: BroadcastAnalytics;
}

export interface BroadcastAudience {
  type: 'all' | 'contacts' | 'tags' | 'segments';
  contactIds?: string[];
  tagIds?: string[];
  segmentIds?: string[];
  estimatedCount: number;
}

export interface BroadcastAnalytics {
  total: number;
  sent: number;
  delivered: number;
  read: number;
  failed: number;
  clicked?: number;
}

