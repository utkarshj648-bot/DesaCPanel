# OsherVest Design System Documentation

## Complete Theme Reference Guide

### 🎨 Color Palette

#### Primary Gradient Colors
```scss
--color-brown-dark: #3A1F0F      // Dark brown base
--color-brown-medium: #845236    // Medium brown
--color-brown-light: #A67C52     // Light brown
--color-warm-orange: #F7A76C      // Warm orange
--color-orange-bright: #FF7A45    // Bright orange accent
--color-peach-soft: #FFB693      // Soft peach
```

#### Background Colors
```scss
--bg-primary: #FFFFFF            // White
--bg-secondary: #F8F4F0          // Off-white
--bg-tertiary: #E6D9CE          // Muted beige
--bg-gradient-start: #3A1F0F     // Gradient start
--bg-gradient-mid: #845236       // Gradient middle
--bg-gradient-end: #F7A76C       // Gradient end
```

#### Text Colors
```scss
--text-primary: #3A1F0F          // Primary text
--text-secondary: #845236        // Secondary text
--text-muted: #A67C52            // Muted text
--text-light: #FFFFFF            // Light text
--text-on-dark: #F8F4F0          // Text on dark
```

#### Accent Colors
```scss
--accent-primary: #FF7A45        // Primary accent
--accent-secondary: #FFB693      // Secondary accent
--accent-hover: #FF8A55          // Hover state
--accent-active: #E66A35         // Active state
```

### 📐 Typography

#### Font Families
- **Primary**: `Inter` (body text, UI elements)
- **Heading**: `Poppins` (headings, titles)
- **Mono**: `Fira Code` (code, technical)

#### Font Sizes
```scss
--text-xs: 0.75rem      // 12px
--text-sm: 0.875rem     // 14px
--text-base: 1rem       // 16px
--text-lg: 1.125rem     // 18px
--text-xl: 1.25rem      // 20px
--text-2xl: 1.5rem      // 24px
--text-3xl: 1.875rem    // 30px
--text-4xl: 2.25rem     // 36px
--text-5xl: 3rem        // 48px
```

#### Font Weights
```scss
--font-light: 300
--font-normal: 400
--font-medium: 500
--font-semibold: 600
--font-bold: 700
--font-extrabold: 800
```

### 📏 Spacing System

```scss
--space-1: 0.25rem    // 4px
--space-2: 0.5rem     // 8px
--space-3: 0.75rem    // 12px
--space-4: 1rem       // 16px
--space-5: 1.25rem    // 20px
--space-6: 1.5rem     // 24px
--space-8: 2rem       // 32px
--space-10: 2.5rem    // 40px
--space-12: 3rem      // 48px
--space-16: 4rem      // 64px
--space-20: 5rem      // 80px
--space-24: 6rem      // 96px
```

### 🔲 Border Radius

```scss
--radius-sm: 0.375rem    // 6px
--radius-md: 0.5rem      // 8px
--radius-lg: 0.75rem     // 12px
--radius-xl: 1rem        // 16px
--radius-2xl: 1.125rem    // 18px
--radius-3xl: 1.5rem     // 24px
--radius-4xl: 1.75rem    // 28px
--radius-full: 9999px    // Full circle
```

### 🌫️ Shadows

```scss
--shadow-soft: 0 2px 8px rgba(0, 0, 0, 0.08)
--shadow-card: 0 4px 12px rgba(0, 0, 0, 0.12)
--shadow-elevated: 0 8px 20px rgba(0, 0, 0, 0.12)
--shadow-floating: 0 12px 32px rgba(0, 0, 0, 0.16)
--shadow-glow: 0 0 20px rgba(255, 122, 69, 0.3)
--shadow-glass: 0 8px 32px rgba(0, 0, 0, 0.1)
```

### ⚡ Transitions

```scss
--transition-fast: 150ms ease-out
--transition-base: 200ms ease-out
--transition-slow: 250ms ease-out
--transition-smooth: 300ms cubic-bezier(0.4, 0, 0.2, 1)
```

## 🧱 Utility Classes

### Cards
```html
<div class="soft-card">Soft card with hover effect</div>
<div class="elevated-card">Elevated card with shadow</div>
<div class="rounded-card">Rounded card</div>
<div class="glass-card">Glassmorphism card</div>
```

### Buttons
```html
<button class="primary-btn">Primary Button</button>
<button class="btn-outline">Outline Button</button>
<button class="btn-ghost">Ghost Button</button>
<button class="btn-icon">Icon Button</button>
```

### Backgrounds
```html
<div class="gradient-bg-primary">Primary Gradient</div>
<div class="gradient-bg-warm">Warm Gradient</div>
<div class="gradient-bg-orange">Orange Gradient</div>
<div class="bg-glass">Glass Background</div>
<div class="bg-soft">Soft Background</div>
```

### Text
```html
<span class="accent-text">Accent colored text</span>
<span class="text-gradient">Gradient text</span>
<span class="text-muted">Muted text</span>
```

### Borders & Radius
```html
<div class="round-xl">XL Radius</div>
<div class="round-2xl">2XL Radius</div>
<div class="round-3xl">3XL Radius</div>
<div class="round-4xl">4XL Radius</div>
```

### Elevation
```html
<div class="elevated">Elevated shadow</div>
<div class="elevated-hover">Hover elevation</div>
```

## 🎬 Animations

### Available Animations
```html
<div class="animate-fade-in">Fade in</div>
<div class="animate-slide-up">Slide up</div>
<div class="animate-slide-in">Slide in</div>
<div class="animate-scale-in">Scale in</div>
```

### Keyframes
- `fadeIn`: Opacity 0 → 1
- `slideUp`: Translate Y 20px → 0, opacity 0 → 1
- `slideIn`: Translate X -20px → 0, opacity 0 → 1
- `scaleIn`: Scale 0.95 → 1, opacity 0 → 1

## 📋 Component Examples

### Login Card
```html
<div class="auth-container gradient-bg-primary">
  <div class="auth-card glass-card">
    <!-- Login form -->
  </div>
</div>
```

### Data Table
```html
<table class="data-grid">
  <thead>
    <tr>
      <th class="grid-header">Header</th>
    </tr>
  </thead>
  <tbody>
    <tr class="grid-row">
      <td class="grid-cell">Cell</td>
    </tr>
  </tbody>
</table>
```

### Sidebar Navigation
```html
<nav class="sidebar">
  <a class="sidebar-item active">Item</a>
</nav>
```

### Tabs
```html
<div class="tab-container">
  <button class="tab-item active">Tab 1</button>
  <button class="tab-item">Tab 2</button>
</div>
```

### Input Field
```html
<div class="input-group">
  <span class="input-icon">👤</span>
  <input class="input-field" type="text" />
</div>
```

### Badge
```html
<span class="badge badge-primary">Badge</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-warning">Warning</span>
<span class="badge badge-error">Error</span>
```

### Tag
```html
<span class="tag">Tag</span>
<span class="tag tag-removable">
  Tag
  <span class="tag-remove">×</span>
</span>
```

## 🎯 Best Practices

### 1. Use Theme Variables
Always use CSS variables instead of hardcoded values:
```scss
// ✅ Good
color: var(--text-primary);
padding: var(--space-4);

// ❌ Bad
color: #3A1F0F;
padding: 16px;
```

### 2. Consistent Spacing
Use the spacing system:
```scss
// ✅ Good
margin: var(--space-4);
gap: var(--space-3);

// ❌ Bad
margin: 15px;
gap: 10px;
```

### 3. Border Radius
Use theme radius values:
```scss
// ✅ Good
border-radius: var(--radius-xl);

// ❌ Bad
border-radius: 12px;
```

### 4. Transitions
Always use theme transitions:
```scss
// ✅ Good
transition: all var(--transition-base);

// ❌ Bad
transition: all 0.2s ease;
```

### 5. Shadows
Use theme shadows for consistency:
```scss
// ✅ Good
box-shadow: var(--shadow-elevated);

// ❌ Bad
box-shadow: 0 4px 12px rgba(0,0,0,0.1);
```

## 📱 Responsive Breakpoints

```scss
--breakpoint-sm: 640px
--breakpoint-md: 768px
--breakpoint-lg: 1024px
--breakpoint-xl: 1280px
--breakpoint-2xl: 1536px
```

## 🔄 Dark Mode (Placeholder)

Dark mode support is prepared but currently maintains the light theme. To enable dark mode:

```scss
@media (prefers-color-scheme: dark) {
  :root {
    // Add dark mode overrides
  }
}
```

## 📚 File Structure

```
src/theme/
├── theme.scss              # Main theme file
├── component-examples.scss # Component styling examples
└── THEME_DOCUMENTATION.md  # This file
```

## 🚀 Quick Start

1. Import theme in `styles.scss`:
```scss
@import './theme/theme.scss';
```

2. Use utility classes in templates:
```html
<div class="soft-card">
  <h2 class="accent-text">Title</h2>
  <button class="primary-btn">Action</button>
</div>
```

3. Use CSS variables in component styles:
```scss
.my-component {
  background: var(--bg-primary);
  color: var(--text-primary);
  padding: var(--space-4);
  border-radius: var(--radius-xl);
}
```

## 🎨 Color Usage Guidelines

- **Primary Gradient**: Use for backgrounds, hero sections
- **Accent Orange**: Use for CTAs, active states, highlights
- **Brown Tones**: Use for text, borders, subtle backgrounds
- **Glass Effects**: Use for cards, modals, overlays
- **Shadows**: Use progressively for depth hierarchy

## ✨ Animation Guidelines

- **Fast (150ms)**: Hover states, quick feedback
- **Base (200ms)**: Standard transitions
- **Slow (250ms)**: Complex animations
- **Smooth (300ms)**: Page transitions, modals

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Maintained by**: OsherVest Design Team

