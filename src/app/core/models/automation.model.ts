export interface Automation {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  flow: AutomationFlow;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

export interface AutomationFlow {
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export interface FlowNode {
  id: string;
  type: 'trigger' | 'condition' | 'action';
  nodeType: NodeType;
  position: { x: number; y: number };
  data: any;
  label?: string;
}

export type NodeType =
  | 'trigger_incoming_message'
  | 'trigger_tag_added'
  | 'trigger_schedule'
  | 'condition_attribute_match'
  | 'condition_keyword_match'
  | 'action_send_template'
  | 'action_tag_contact'
  | 'action_assign_agent'
  | 'action_close_conversation';

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

