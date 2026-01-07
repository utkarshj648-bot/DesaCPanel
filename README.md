# OsherVest WhatsApp Customer Engagement Platform

A complete, enterprise-grade WhatsApp Customer Engagement Platform frontend built with Angular 17+, inspired by WATI's functionality.

## Features

### 🏗️ Architecture
- **Angular 17+** with standalone components
- **Signals** for reactive state management
- **Route-based lazy loading** for optimal performance
- **RxJS best practices** throughout
- **Signals-based stores** for state management
- **Multi-tenant, enterprise-scale SaaS** architecture

### 📦 Modules

#### 1. **Auth Module**
- Login/Signup pages
- Route guards
- Authentication service with signals

#### 2. **Dashboard Module**
- Overview widgets
- Recent conversations
- Quick actions
- Statistics cards

#### 3. **Inbox Module** (3-Column Layout)
- **Left Panel**: Conversations list with search, filters, and real-time updates
- **Center Panel**: WhatsApp-style chat window with:
  - Message bubbles (text, image, video, audio, documents, location, stickers)
  - Template messages
  - Quick replies
  - Message statuses (sent, delivered, read)
  - Smart composer with emoji picker, canned responses, template picker
  - Attachment uploader
  - Variables replacement
  - Internal notes
  - Tagging system
  - Conversation assignment
- **Right Panel**: Contact details with attributes, tags, timeline

#### 4. **Contacts Module**
- Advanced data table
- Create/edit contact forms
- Tags management
- Segments (dynamic filters)
- Import/Export contacts (CSV UI)
- Search + multi-filter system
- Bulk actions

#### 5. **Templates Module**
- Template list view
- Category & status filters
- Template preview side panel
- Template builder UI (header, body, footer, buttons)

#### 6. **Broadcasts Module**
- Campaign wizard (4 steps):
  - Choose Template
  - Choose Audience (contacts, tags, segments)
  - Schedule (now or later)
  - Review
- Broadcast analytics dashboard

#### 7. **Automations Module**
- Flow builder UI (drag & drop placeholder)
- Node types: Triggers, Conditions, Actions
- JSON flow preview panel

#### 8. **Analytics Module**
- Conversations volume
- Response time metrics
- Agent performance
- Broadcast performance
- Chart placeholders

#### 9. **Settings Module**
- Business settings
- Team members & roles
- WhatsApp numbers management
- API Keys management
- Webhook configuration

#### 10. **Integrations Module**
- Shopify integration
- WooCommerce integration
- Zapier integration
- Custom API integration
- Webhooks

### 🎨 Design
- Modern, clean UI with brown/orange color scheme
- Responsive layouts
- Dark mode support
- Smooth animations and transitions
- Accessibility-focused components

### 🧩 Shared Components
- Data Table (sortable, searchable, paginated)
- Tags
- Badges
- Avatar (with status indicators)
- Modal
- Side Drawer
- Confirmation Dialog
- Multi-select Dropdown
- Loading Skeletons

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Angular CLI 17+

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Navigate to `http://localhost:4200`

### Build

```bash
npm run build
```

## Project Structure

```
src/app/
├── core/              # Core services, guards, interceptors, models
├── shared/            # Reusable UI components
└── modules/
    ├── auth/          # Authentication
    ├── dashboard/     # Dashboard
    ├── inbox/         # Team inbox (3-column layout)
    ├── contacts/      # Contact management
    ├── templates/     # WhatsApp templates
    ├── broadcasts/    # Broadcast campaigns
    ├── automations/   # Automation flows
    ├── analytics/     # Analytics & reports
    ├── settings/      # Settings & configuration
    └── integrations/ # Third-party integrations
```

## Key Technologies

- **Angular 17+**: Framework
- **Signals**: Reactive state management
- **RxJS**: Reactive programming
- **TypeScript**: Type safety
- **SCSS**: Styling
- **Standalone Components**: Modern Angular architecture

## State Management

The application uses **Signals-based stores** for state management:
- `InboxStore`: Manages conversations, messages, and contacts
- Service-based stores with computed signals for reactive updates

## WebSocket Integration

Mock WebSocket service is included (`WebSocketService`). Replace with actual WebSocket implementation when connecting to backend.

## Mock Data

All modules include mock data for development and testing. Replace with actual API calls when integrating with backend.

## Development Notes

- All routes are lazy-loaded for optimal performance
- Components are standalone (no NgModules)
- Signals are used for reactive state
- TypeScript strict mode enabled
- Modern ES2022 target

## Next Steps

1. Connect to backend APIs
2. Implement real WebSocket connections
3. Add charting library (ngx-charts or ng2-charts) for Analytics
4. Implement drag-and-drop for Automation flow builder
5. Add file upload functionality
6. Implement real-time message delivery status
7. Add unit and e2e tests

## License

Proprietary - OsherVest

