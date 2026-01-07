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
  segmentIds?: string[];
}

export interface ContactSegment {
  id: string;
  name: string;
  description?: string;
  filterCriteria: SegmentFilter[];
  contactCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface SegmentFilter {
  field: string;
  operator: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan';
  value: any;
}

