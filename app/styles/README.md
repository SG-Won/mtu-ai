# MTU AI CSS Module Structure

## Overview

This directory contains the foundational CSS files for the MTU AI project. The structure uses CSS Modules with BEM naming conventions and CSS variables for theme consistency.

## Files

### 1. `variables.css`
Global CSS variables representing all design tokens from `lib/theme.ts`.

**Import in globals.css or layout.tsx:**
```css
@import './styles/variables.css';
```

**Available Variables:**
- **Colors**: `--color-primary`, `--color-primary-hover`, `--color-primary-deep`, `--color-background`, `--color-surface`, etc.
- **Spacing**: `--spacing-xs` (4px) through `--spacing-2xl` (32px)
- **Border Radius**: `--border-radius-sm` (4px) through `--border-radius-xl` (16px)
- **Shadows**: `--shadow-card`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-none`
- **Typography**: Font sizes, weights, and line heights
- **Transitions**: `--transition-fast`, `--transition-normal`, `--transition-slow`
- **Z-Index**: Layering scale from dropdown (100) to tooltip (600)

### 2. `common.module.css`
Reusable component classes using BEM naming convention and CSS variables.

**Import in components:**
```tsx
import styles from '@/app/styles/common.module.css';
```

**Main Categories:**

#### Display & Layout
- `.flex`, `.flexCol`, `.flexCenter`, `.flexBetween`, `.flexStart`, `.flexEnd`
- `.grid`, `.gridAuto`, `.gridCols2`, `.gridCols3`

#### Spacing
- Gap: `.gapXs`, `.gapSm`, `.gapMd`, `.gapLg`, `.gapXl`, `.gap2xl`
- Padding: `.pXs`, `.pSm`, `.pMd`, `.pLg`, `.pXl`, `.p2xl`
- Padding horizontal: `.pxXs`, `.pxSm`, `.pxMd`, `.pxLg`, `.pxXl`, `.px2xl`
- Padding vertical: `.pyXs`, `.pySm`, `.pyMd`, `.pyLg`, `.pyXl`, `.py2xl`
- Margin: `.mXs`, `.mSm`, `.mMd`, `.mLg`, `.mXl`, `.m2xl`, `.m0`
- Margin bottom: `.mbXs`, `.mbSm`, `.mbMd`, `.mbLg`, `.mbXl`, `.mb2xl`
- Margin top: `.mtXs`, `.mtSm`, `.mtMd`, `.mtLg`, `.mtXl`, `.mt2xl`

#### Border Radius
- `.roundedSm`, `.roundedMd`, `.roundedLg`, `.roundedXl`, `.roundedFull`, `.roundedNone`

#### Shadows
- `.shadowCard`, `.shadowSm`, `.shadowMd`, `.shadowLg`, `.shadowNone`

#### Text & Colors
- Alignment: `.textCenter`, `.textLeft`, `.textRight`, `.textJustify`
- Colors: `.textPrimary`, `.textMuted`, `.textDisabled`, `.textSuccess`, `.textWarning`
- Sizes: `.textXs`, `.textSm`, `.textBase`, `.textMd`, `.textLg`, `.textXl`, `.text2xl`, `.text3xl`
- Weights: `.fontNormal`, `.fontMedium`, `.fontSemibold`, `.fontBold`

#### Backgrounds
- `.bgPrimary`, `.bgPrimaryDeep`, `.bgPrimaryTint`
- `.bgSurface`, `.bgSurfaceSoft`, `.bgBackground`
- `.bgSuccess`, `.bgWarning`, `.bgNeutralBadge`

#### Components

**Buttons (BEM):**
```tsx
<button className={styles.buttonPrimary}>Primary Button</button>
<button className={styles.buttonSecondary}>Secondary Button</button>
<button className={styles.buttonText}>Text Button</button>
<button className={`${styles.buttonPrimary} ${styles.buttonSmall}`}>Small Primary</button>
<button className={`${styles.buttonPrimary} ${styles.buttonLarge}`}>Large Primary</button>
<button className={`${styles.buttonPrimary} ${styles.buttonFullWidth}`}>Full Width</button>
```

**Cards (BEM):**
```tsx
<div className={styles.card}>
  <div className={styles.cardHeader}>
    <h3 className={styles.cardHeaderTitle}>Card Title</h3>
  </div>
  <div className={styles.cardContent}>
    Card content goes here
  </div>
  <div className={styles.cardFooter}>
    <button className={styles.buttonSecondary}>Cancel</button>
    <button className={styles.buttonPrimary}>Save</button>
  </div>
</div>
```

**Forms:**
```tsx
<div className={styles.formGroup}>
  <label className={styles.label}>
    Name
    <span className={styles.labelRequired}></span>
  </label>
  <input className={styles.input} type="text" placeholder="Enter name" />
  <div className={styles.formHelperText}>This is a helper text</div>
</div>
```

**Input Controls:**
- `.input` (default, text inputs)
- `.inputSmall`, `.inputLarge`
- `.inputError`
- `.select` (styled select dropdown)
- `.textarea`

**Badges (BEM):**
```tsx
<span className={styles.badgeDefault}>Default Badge</span>
<span className={styles.badgeSuccess}>Success Badge</span>
<span className={styles.badgeWarning}>Warning Badge</span>
<span className={styles.badgePrimary}>Primary Badge</span>
<span className={`${styles.badgeSuccess} ${styles.badgeDot}`}>With Dot</span>
```

**Other Utilities:**
- `.truncate` - Truncate text with ellipsis
- `.lineClamp2`, `.lineClamp3` - Limit lines with ellipsis
- `.cursorPointer`, `.cursorDefault`, `.cursorDisabled`
- `.hidden`, `.invisible`, `.visually-hidden`
- `.transition`, `.transitionFast`, `.transitionSlow`

### 3. `layouts.module.css`
Layout structures for pages and app-wide patterns.

**Import in layout components:**
```tsx
import styles from '@/app/styles/layouts.module.css';
```

**Main Sections:**

#### Page Structure
```tsx
// Main layout wrapper
<div className={styles.mainLayout}>
  {/* Header, sidebar, main content, footer */}
</div>

// Content wrapper with max-width
<div className={styles.mainContentWrapper}>
  {/* Page content constrained to 1120px */}
</div>
```

#### Header
```tsx
<header className={styles.appHeader}>
  <div className={styles.appHeaderLeft}>
    <div className={styles.appHeaderLogo}>
      <div className={styles.appHeaderLogoIcon}>AI</div>
      <span>감신 AI</span>
    </div>
  </div>
  <nav className={styles.appHeaderCenter}>
    {/* Navigation items */}
  </nav>
  <div className={styles.appHeaderRight}>
    {/* User menu, search, etc. */}
  </div>
</header>
```

#### Sidebar Navigation
```tsx
<aside className={styles.sidebar}>
  <nav className={styles.sidebarNav}>
    <div className={styles.sidebarNavSection}>
      <h4 className={styles.sidebarNavSectionTitle}>주요 메뉴</h4>
      <a href="/" className={`${styles.sidebarNavItem} ${styles['sidebarNavItem--active']}`}>
        성경 검색
      </a>
      <a href="/sermon" className={styles.sidebarNavItem}>
        설교 준비
      </a>
    </div>
  </nav>
</aside>
```

#### Page Header Variants
```tsx
// Simple page header
<div className={styles.pageHeader}>
  <h1 className={styles.pageTitle}>Page Title</h1>
  <p className={styles.pageDescription}>Page description</p>
  <div className={styles.pageHeaderActions}>
    {/* Action buttons */}
  </div>
</div>

// Colored variant
<div className={styles.pageHeaderColored}>
  <h1 className={styles.pageTitle}>Featured Title</h1>
  <p className={styles.pageSubtitle}>With background color</p>
</div>
```

#### Content Layouts
```tsx
// Single column
<div className={styles.pageContent}>
  {/* Main content */}
</div>

// With sidebar
<div className={styles.pageContentWithSidebar}>
  <div className={styles.pageContentMain}>
    {/* Main content */}
  </div>
  <aside className={styles.pageContentSidebar}>
    {/* Sidebar content */}
  </aside>
</div>

// Grid layouts
<div className={styles.gridLayout2Col}>
  {/* 2-column responsive grid */}
</div>

<div className={styles.gridLayout3Col}>
  {/* 3-column responsive grid (stacks on tablet/mobile) */}
</div>

<div className={styles.gridLayoutAuto}>
  {/* Auto-fit grid with 300px minimum */}
</div>
```

#### Tabs
```tsx
<div className={styles.tabs}>
  <ul className={styles.tabsList}>
    <li>
      <a href="#" className={`${styles.tabsItem} ${styles['tabsItem--active']}`}>
        Tab 1
      </a>
    </li>
    <li>
      <a href="#" className={styles.tabsItem}>
        Tab 2
      </a>
    </li>
  </ul>
  <div className={styles.tabsContent}>
    {/* Tab content */}
  </div>
</div>
```

#### Alerts/Banners
```tsx
<div className={styles.alertInfo}>
  <div className={styles.alertIcon}>ℹ️</div>
  <div className={styles.alertContent}>
    <h4 className={styles.alertTitle}>Information</h4>
    <p className={styles.alertMessage}>This is an informational alert.</p>
  </div>
</div>

<div className={styles.alertSuccess}>
  {/* Success alert */}
</div>

<div className={styles.alertWarning}>
  {/* Warning alert */}
</div>

<div className={styles.alertError}>
  {/* Error alert */}
</div>
```

#### Breadcrumbs
```tsx
<nav className={styles.breadcrumb}>
  <span className={styles.breadcrumbItem}>
    <a href="/" className={styles.breadcrumbLink}>Home</a>
  </span>
  <span className={styles.breadcrumbSeparator}>/</span>
  <span className={styles.breadcrumbItem}>
    <a href="/sermon" className={styles.breadcrumbLink}>Sermon</a>
  </span>
  <span className={styles.breadcrumbSeparator}>/</span>
  <span className={`${styles.breadcrumbItem} ${styles['breadcrumbItem--current']}`}>
    Current Page
  </span>
</nav>
```

#### Modal/Dialog
```tsx
<div className={styles.modalBackdrop}>
  <div className={styles.modal}>
    <header className={styles.modalHeader}>
      <h2 className={styles.modalTitle}>Modal Title</h2>
      <button className={styles.modalClose} aria-label="Close">×</button>
    </header>
    <div className={styles.modalContent}>
      {/* Modal content */}
    </div>
    <footer className={styles.modalFooter}>
      <button className={styles.buttonSecondary}>Cancel</button>
      <button className={styles.buttonPrimary}>Confirm</button>
    </footer>
  </div>
</div>
```

#### Footer
```tsx
<footer className={styles.footer}>
  <div className={styles.footerContent}>
    <div className={styles.footerSection}>
      <h3 className={styles.footerSectionTitle}>About</h3>
      <div className={styles.footerLinks}>
        <a href="#" className={styles.footerLink}>About Us</a>
        <a href="#" className={styles.footerLink}>Contact</a>
      </div>
    </div>
  </div>
  <div className={styles.footerBottom}>
    <div className={styles.footerCopyright}>
      <span>© 2024 감신 AI</span>
    </div>
    <div className={styles.footerSocial}>
      {/* Social links */}
    </div>
  </div>
</footer>
```

## Usage Examples

### Setting up global variables

Add to your `globals.css` or `app/layout.tsx`:

```css
/* In globals.css */
@import './styles/variables.css';

body {
  color: var(--color-text);
  background-color: var(--color-background);
  font-family: var(--font-family-base);
}
```

### Using in components

```tsx
import styles from '@/app/styles/common.module.css';
import layoutStyles from '@/app/styles/layouts.module.css';

export function MyComponent() {
  return (
    <div className={`${styles.flex} ${styles.flexBetween} ${styles.pLg}`}>
      <h2 className={`${styles.textMd} ${styles.fontSemibold}`}>
        Title
      </h2>
      <button className={styles.buttonPrimary}>
        Action
      </button>
    </div>
  );
}
```

### Combining utilities

```tsx
// Mix multiple utility classes
<div className={`${styles.flex} ${styles.flexCenter} ${styles.gapMd} ${styles.pXl} ${styles.roundedMd} ${styles.shadowCard}`}>
  <span className={styles.badgeSuccess}>Active</span>
  <p className={styles.textSm}>Status message</p>
</div>
```

## CSS Variable Reference

### Color Variables
All theme colors from `lib/theme.ts` are available as CSS variables:
- Primary: `--color-primary`, `--color-primary-hover`, `--color-primary-deep`, `--color-primary-tint`
- Backgrounds: `--color-background`, `--color-surface`, `--color-surface-soft`
- Text: `--color-text`, `--color-text-muted`, `--color-text-muted-alt`, `--color-text-disabled`
- States: `--color-success`, `--color-warning`, `--color-neutral-badge`

### Spacing Scale
- `--spacing-xs`: 4px
- `--spacing-sm`: 8px
- `--spacing-md`: 12px
- `--spacing-lg`: 16px
- `--spacing-xl`: 24px
- `--spacing-2xl`: 32px

### Border Radius
- `--border-radius-sm`: 4px
- `--border-radius-md`: 8px
- `--border-radius-lg`: 12px
- `--border-radius-xl`: 16px

### Shadows
- `--shadow-card`: Primary card shadow
- `--shadow-sm`: Small shadow
- `--shadow-md`: Medium shadow
- `--shadow-lg`: Large shadow

### Typography
- Sizes: `--font-size-xs` (12px) through `--font-size-4xl` (32px)
- Weights: `--font-weight-normal` (400), `--font-weight-medium` (500), `--font-weight-semibold` (600), `--font-weight-bold` (700)
- Line heights: `--line-height-tight` (1.2), `--line-height-normal` (1.5), `--line-height-relaxed` (1.75), `--line-height-loose` (2)

## BEM Naming Convention

All component classes follow BEM (Block, Element, Modifier):

- **Block**: `.button`, `.card`, `.input`
- **Element**: `.card__header`, `.card__content`, `.button__icon`
- **Modifier**: `.button--primary`, `.button--small`, `.tabsItem--active`

## Responsive Behavior

All layouts include responsive breakpoints:
- **Desktop**: 1024px and up
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px

Grid layouts automatically adjust:
- 3-column → 2-column on tablet
- 2-column → 1-column on mobile

## Best Practices

1. **Use CSS variables** instead of hardcoding colors
2. **Compose classes** using template literals: `` `${styles.flex} ${styles.gapMd}` ``
3. **Follow BEM naming** for custom CSS modules
4. **Keep specificity low** by avoiding nested selectors
5. **Test responsive** behavior on mobile, tablet, and desktop
6. **Reuse common patterns** (flex, gap, padding utilities)
7. **Use semantic HTML** with appropriate ARIA attributes

## Migration Guide

If updating existing inline styles to use these modules:

1. Replace inline `style={{}}` with CSS Module classes
2. Use CSS variables for theme values
3. Update component imports to include layout/common styles
4. Test responsive behavior on all screen sizes
5. Verify color contrast for accessibility

## Performance Notes

- CSS Modules are scoped, preventing naming conflicts
- Variables are defined once and reused globally
- BEM naming ensures predictable specificity
- Responsive breakpoints use media queries for optimal bundle size

---

**Last Updated**: December 2024
**Next.js Version**: 16.5.1+
**Browser Support**: All modern browsers (ES2020+)
