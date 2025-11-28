# Style Guide - CorporatePro

Comprehensive design system documentation for the CorporatePro Angular website.

---

## 🎨 Color Palette

### Primary Colors

Our primary color is a professional blue that conveys trust, reliability, and innovation.

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#2563eb` | Primary buttons, links, key UI elements |
| Primary Light | `#3b82f6` | Hover states, lighter accents |
| Primary Dark | `#1e40af` | Active states, darker emphasis |
| Primary Pale | `#eff6ff` | Backgrounds, subtle highlights |

**CSS Variables:**
```scss
--color-primary: #2563eb;
--color-primary-light: #3b82f6;
--color-primary-dark: #1e40af;
--color-primary-pale: #eff6ff;
```

### Secondary Colors

The secondary teal accent adds vibrancy and complements the primary blue.

| Color | Hex | Usage |
|-------|-----|-------|
| Secondary | `#0891b2` | Secondary buttons, accents |
| Secondary Light | `#06b6d4` | Hover states |
| Secondary Dark | `#0e7490` | Active states |

### Neutral Colors

A comprehensive gray scale for backgrounds, text, and UI elements.

| Color | Hex | Usage |
|-------|-----|-------|
| Gray 50 | `#f9fafb` | Light backgrounds |
| Gray 100 | `#f3f4f6` | Subtle backgrounds |
| Gray 200 | `#e5e7eb` | Borders, dividers |
| Gray 300 | `#d1d5db` | Disabled elements |
| Gray 400 | `#9ca3af` | Placeholder text |
| Gray 500 | `#6b7280` | Secondary text |
| Gray 600 | `#4b5563` | Body text |
| Gray 700 | `#374151` | Headings |
| Gray 800 | `#1f2937` | Dark UI elements |
| Gray 900 | `#111827` | Primary text, dark backgrounds |

### Semantic Colors

Colors with specific meanings and purposes.

| Color | Hex | Usage |
|-------|-----|-------|
| Success | `#10b981` | Success messages, positive actions |
| Warning | `#f59e0b` | Warning messages, caution |
| Error | `#ef4444` | Error messages, destructive actions |
| Info | `#3b82f6` | Informational messages |

---

## 📝 Typography

### Font Family

**Primary Font:** Inter  
A modern, professional sans-serif font optimized for digital interfaces.

```scss
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
```

**Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### Font Sizes

| Size | Rem | Pixels | Usage |
|------|-----|--------|-------|
| xs | 0.75rem | 12px | Small labels, captions |
| sm | 0.875rem | 14px | Secondary text, metadata |
| base | 1rem | 16px | Body text, inputs |
| lg | 1.125rem | 18px | Large body text |
| xl | 1.25rem | 20px | Small headings |
| 2xl | 1.5rem | 24px | H4 |
| 3xl | 1.875rem | 30px | H3 |
| 4xl | 2.25rem | 36px | H2 |
| 5xl | 3rem | 48px | H1 |
| 6xl | 3.75rem | 60px | Hero headings |

### Font Weights

| Weight | Value | Usage |
|--------|-------|-------|
| Light | 300 | Subtle emphasis |
| Normal | 400 | Body text |
| Medium | 500 | UI elements, labels |
| Semibold | 600 | Subheadings, emphasis |
| Bold | 700 | Headings, strong emphasis |

### Line Heights

| Name | Value | Usage |
|------|-------|-------|
| Tight | 1.25 | Headings, compact text |
| Snug | 1.375 | UI elements |
| Base | 1.5 | Body text |
| Relaxed | 1.625 | Long-form content |
| Loose | 2 | Special emphasis |

### Typography Examples

```html
<!-- Headings -->
<h1>Page Title (48px, Bold)</h1>
<h2>Section Heading (36px, Bold)</h2>
<h3>Subsection (30px, Bold)</h3>
<h4>Component Title (24px, Semibold)</h4>

<!-- Body Text -->
<p>Standard paragraph text (16px, Regular, line-height 1.625)</p>
<p class="text-secondary">Secondary text with muted color</p>
```

---

## 📏 Spacing System

A consistent 8px-based spacing scale.

| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| xs | 0.5rem | 8px | Tight spacing |
| sm | 0.75rem | 12px | Compact layouts |
| md | 1rem | 16px | Standard spacing |
| lg | 1.5rem | 24px | Comfortable spacing |
| xl | 2rem | 32px | Section spacing |
| 2xl | 3rem | 48px | Large sections |
| 3xl | 4rem | 64px | Major sections |
| 4xl | 6rem | 96px | Page sections |
| 5xl | 8rem | 128px | Hero sections |

**CSS Variables:**
```scss
--spacing-xs: 0.5rem;
--spacing-sm: 0.75rem;
--spacing-md: 1rem;
--spacing-lg: 1.5rem;
--spacing-xl: 2rem;
// ... etc
```

---

## 🔘 Components

### Buttons

#### Primary Button
Used for primary actions (CTAs, form submissions).

```html
<button class="btn btn-primary">Primary Action</button>
```

**Styles:**
- Background: `var(--color-primary)`
- Text: White
- Padding: `0.75rem 1.5rem`
- Border radius: `0.5rem`
- Hover: Darker background, subtle lift

#### Secondary Button
Used for secondary actions.

```html
<button class="btn btn-secondary">Secondary Action</button>
```

**Styles:**
- Background: Transparent
- Border: 2px solid primary
- Text: Primary color
- Hover: Light primary background

#### Sizes
```html
<button class="btn btn-primary btn-sm">Small</button>
<button class="btn btn-primary">Medium</button>
<button class="btn btn-primary btn-lg">Large</button>
```

### Cards

Cards are used to group related content and UI elements.

```html
<div class="card">
  <h3 class="card-title">Card Title</h3>
  <p class="card-content">Card content goes here...</p>
</div>
```

**Styles:**
- Background: White
- Border: 1px solid `var(--color-border)`
- Border radius: `0.75rem`
- Padding: `2rem`
- Shadow on hover
- Lift effect on hover

### Forms

#### Input Fields
```html
<div class="form-group">
  <label class="form-label">Label</label>
  <input type="text" class="form-input" placeholder="Enter text...">
</div>
```

#### Textarea
```html
<div class="form-group">
  <label class="form-label">Message</label>
  <textarea class="form-textarea" placeholder="Your message..."></textarea>
</div>
```

**Field Styles:**
- Border: 1px solid `var(--color-border)`
- Border radius: `0.5rem`
- Padding: `0.75rem 1rem`
- Focus: Primary border with subtle shadow

---

## 🎭 Shadows

Elevation system for depth and hierarchy.

| Name | Value | Usage |
|------|-------|-------|
| sm | `0 1px 2px rgba(0,0,0,0.05)` | Subtle elevation |
| md | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| lg | `0 10px 15px rgba(0,0,0,0.1)` | Elevated cards |
| xl | `0 20px 25px rgba(0,0,0,0.1)` | Modals, dropdowns |
| 2xl | `0 25px 50px rgba(0,0,0,0.25)` | Highest elevation |

---

## 📐 Border Radius

Consistent rounding for UI elements.

| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| sm | 0.25rem | 4px | Small elements |
| md | 0.375rem | 6px | Inputs, tags |
| lg | 0.5rem | 8px | Buttons, cards |
| xl | 0.75rem | 12px | Larger cards |
| 2xl | 1rem | 16px | Feature sections |
| full | 9999px | Circular | Avatars, pills |

---

## 🎬 Animations

### Transitions

Smooth, natural transitions enhance user experience.

| Token | Duration | Easing | Usage |
|-------|----------|--------|-------|
| fast | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Hover states |
| base | 250ms | cubic-bezier(0.4, 0, 0.2, 1) | Standard transitions |
| slow | 350ms | cubic-bezier(0.4, 0, 0.2, 1) | Complex animations |

### Keyframe Animations

```scss
// Fade In
.fade-in {
  animation: fadeIn 0.6s ease-out;
}

// Slide In from Left
.slide-in-left {
  animation: slideInLeft 0.6s ease-out;
}

// Slide In from Right
.slide-in-right {
  animation: slideInRight 0.6s ease-out;
}
```

---

## 📱 Responsive Breakpoints

Mobile-first responsive design approach.

| Breakpoint | Width | Device |
|------------|-------|--------|
| Mobile | < 768px | Phones |
| Tablet | 768px - 1024px | Tablets |
| Desktop | > 1024px | Desktops, laptops |

### Media Queries

```scss
// Mobile
@media (max-width: 768px) {
  // Mobile styles
}

// Tablet
@media (min-width: 769px) and (max-width: 1024px) {
  // Tablet styles
}

// Desktop
@media (min-width: 1025px) {
  // Desktop styles
}
```

---

## 🎯 Layout Patterns

### Container

Centered content container with maximum width.

```html
<div class="container">
  <!-- Content -->
</div>
```

**Properties:**
- Max width: 1280px
- Padding: 1.5rem (mobile: 1rem)
- Centered with auto margins

### Grid System

Responsive CSS Grid layout.

```html
<div class="grid grid-cols-3">
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
</div>
```

**Available Classes:**
- `grid-cols-1` - Single column
- `grid-cols-2` - Two columns
- `grid-cols-3` - Three columns
- `grid-cols-4` - Four columns

Auto-responsive:
- 4 columns → 2 on tablet → 1 on mobile
- Gap: 2rem (32px)

### Sections

Full-width page sections.

```html
<section class="section">
  <div class="container">
    <!-- Section content -->
  </div>
</section>
```

**Variants:**
- `.section` - Standard white background
- `.section-gray` - Light gray background
- Padding: 6rem vertical (4rem on mobile)

---

## ♿ Accessibility

### Color Contrast

All text meets WCAG 2.1 AA standards:
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum
- UI components: 3:1 minimum

### Focus States

All interactive elements have visible focus indicators:
```scss
&:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
```

### Semantic HTML

- Proper heading hierarchy (h1-h6)
- Semantic landmarks (header, nav, main, footer)
- Alt text for images
- ARIA labels where needed

---

## 🎨 Icon System

Icons use emoji for simplicity and universal compatibility:

| Category | Icons |
|----------|-------|
| Business | 📊 📈 💼 🎯 |
| Technology | 💻 ☁️ 🔒 ⚙️ |
| Communication | 📧 📞 📍 💬 |
| Status | ✓ ⚠️ ℹ️ ✗ |

For production, consider replacing with:
- Font Awesome
- Heroicons
- Material Icons
- Custom SVG icons

---

## 📚 Best Practices

### Do's
✅ Use the defined color palette  
✅ Maintain consistent spacing  
✅ Follow the typography hierarchy  
✅ Use semantic HTML  
✅ Test on multiple devices  
✅ Ensure accessibility standards  

### Don'ts
❌ Create custom colors outside the palette  
❌ Use arbitrary spacing values  
❌ Mix font families  
❌ Use decorative fonts for body text  
❌ Forget mobile responsiveness  
❌ Ignore accessibility  

---

## 🔄 Version History

**v1.0.0** - Initial design system
- Complete color palette
- Typography system
- Component library
- Responsive grid
- Animation framework

---

**Questions or suggestions?** Open an issue or submit a pull request.

**Built with ❤️ for CorporatePro**
