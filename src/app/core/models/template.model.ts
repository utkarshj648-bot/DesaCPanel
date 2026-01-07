export interface WhatsAppTemplate {
  id: string;
  name: string;
  category: string;
  language: string;
  status: 'pending' | 'approved' | 'rejected';
  header?: TemplateHeader;
  body: string;
  footer?: string;
  buttons?: TemplateButton[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateHeader {
  type: 'text' | 'image' | 'video' | 'document';
  content?: string;
  mediaUrl?: string;
}

export interface TemplateButton {
  type: 'url' | 'call' | 'quick_reply';
  text: string;
  url?: string;
  phoneNumber?: string;
}

export interface TemplateVariable {
  name: string;
  example: string;
  required: boolean;
}

