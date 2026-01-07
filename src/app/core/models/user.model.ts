export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'agent' | 'viewer';
  avatar: string | null;
  permissions: string[];
  lastSeen?: Date;
  isOnline?: boolean;
}

