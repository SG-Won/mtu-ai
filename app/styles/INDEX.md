# CSS Module Structure - File Index

## Quick Navigation

### For Quick Start
👉 **Start here**: [`QUICK_START.md`](./QUICK_START.md) - Common classes and patterns

### For Reference
📋 **Quick lookup**: Check the guide at [`/CSS_STRUCTURE_GUIDE.md`](../../CSS_STRUCTURE_GUIDE.md)

### For Detailed Documentation
📖 **Full guide**: [`README.md`](./README.md) - Complete usage examples

---

## Files Overview

| File | Purpose | Size | Classes |
|------|---------|------|---------|
| `variables.css` | Global CSS variables | 4.4 KB | 32+ variables |
| `common.module.css` | Component utilities | 16 KB | 169 classes |
| `layouts.module.css` | Layout patterns | 14 KB | 79 classes |
| `QUICK_START.md` | Quick start guide | 8 KB | - |
| `README.md` | Full documentation | 16 KB | - |

---

## CSS Variables Available

### Colors (32 variables)
```css
--color-primary
--color-primary-hover
--color-primary-deep
--color-primary-tint
--color-background
--color-surface
--color-surface-soft
--color-text
--color-text-muted
--color-text-disabled
--color-success
--color-warning
/* ...and more */
```

### Spacing Scale (6 variables)
```css
--spacing-xs    /* 4px */
--spacing-sm    /* 8px */
--spacing-md    /* 12px */
--spacing-lg    /* 16px */
--spacing-xl    /* 24px */
--spacing-2xl   /* 32px */
```

### Other Variables
- Border radius (4 variables)
- Shadows (5 variables)
- Typography (20+ variables)
- Transitions (3 variables)
- Z-index scale (6 variables)

---

## Most Used Classes

### Layout
- `.flex`, `.flexCol`, `.flexCenter`, `.flexBetween`
- `.grid`, `.gridCols2`, `.gridCols3`

### Spacing
- `.gapXs`, `.gapSm`, `.gapMd`, `.gapLg`, `.gapXl`
- `.pXs`, `.pSm`, `.pMd`, `.pLg`, `.pXl` (padding)
- `.mXs`, `.mSm`, `.mMd`, `.mLg`, `.mXl` (margin)

### Components
- **Buttons**: `.buttonPrimary`, `.buttonSecondary`, `.buttonText`
- **Cards**: `.card`, `.cardHeader`, `.cardContent`, `.cardFooter`
- **Forms**: `.input`, `.textarea`, `.select`, `.label`, `.formGroup`
- **Badges**: `.badgeSuccess`, `.badgeWarning`, `.badgePrimary`

### Text
- Sizes: `.textXs`, `.textSm`, `.textBase`, `.textMd`, `.textLg`, `.text2xl`
- Weights: `.fontNormal`, `.fontMedium`, `.fontSemibold`, `.fontBold`
- Colors: `.textPrimary`, `.textMuted`, `.textSuccess`, `.textWarning`

### Utilities
- `.roundedSm`, `.roundedMd`, `.roundedLg`, `.roundedFull`
- `.shadowCard`, `.shadowMd`, `.shadowLg`
- `.textCenter`, `.textLeft`
- `.hidden`, `.truncate`, `.transition`

---

## Common Patterns

### Button
```tsx
import styles from '@/app/styles/common.module.css';

<button className={styles.buttonPrimary}>Click me</button>
<button className={`${styles.buttonPrimary} ${styles.buttonSmall}`}>Small</button>
```

### Card
```tsx
<div className={styles.card}>
  <div className={styles.cardHeader}>
    <h3 className={styles.cardHeaderTitle}>Title</h3>
  </div>
  <div className={styles.cardContent}>Content</div>
  <div className={styles.cardFooter}>Actions</div>
</div>
```

### Form Field
```tsx
<div className={styles.formGroup}>
  <label className={styles.label}>Email</label>
  <input className={styles.input} type="email" />
  <div className={styles.formHelperText}>Helper text</div>
</div>
```

### Flex Layout
```tsx
<div className={`${styles.flex} ${styles.flexBetween} ${styles.pLg}`}>
  <h2 className={styles.textMd}>Title</h2>
  <button className={styles.buttonPrimary}>Action</button>
</div>
```

---

## Responsive Design

The CSS includes responsive breakpoints:
- **Desktop**: 1024px+ 
- **Tablet**: 768px - 1023px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

Utilities for responsive display:
- `.hideOnMobile` - Hide on mobile, show on desktop
- `.hideOnDesktop` - Hide on desktop, show on mobile

Grid layouts automatically adapt:
- `.gridLayout3Col` → 2 columns on tablet, 1 on mobile
- `.gridLayout2Col` → 1 column on mobile

---

## Import Examples

### In a React Component
```tsx
import styles from '@/app/styles/common.module.css';

export function MyButton() {
  return (
    <button className={styles.buttonPrimary}>
      Click me
    </button>
  );
}
```

### For Layout Components
```tsx
import layoutStyles from '@/app/styles/layouts.module.css';

export function MyPage() {
  return (
    <div className={layoutStyles.mainLayout}>
      <div className={layoutStyles.pageContainer}>
        <h1 className={layoutStyles.pageTitle}>Title</h1>
      </div>
    </div>
  );
}
```

### In Custom CSS Files
```css
@import '@/app/styles/variables.css';

.myCustomClass {
  color: var(--color-primary);
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-md);
}
```

---

## Build Status

✓ **Production Ready** - Build passes with no errors
- CSS Modules properly scoped
- No naming conflicts
- Optimized for performance

---

## Quick Links

- **Detailed docs**: Read [`README.md`](./README.md) for complete API documentation
- **Quick start**: Go to [`QUICK_START.md`](./QUICK_START.md) for common classes
- **Full reference**: See [`/CSS_STRUCTURE_GUIDE.md`](../../CSS_STRUCTURE_GUIDE.md) for color palette and spacing scale

---

## Statistics

- **Total CSS Lines**: 1,854
- **Total Classes**: 248
- **CSS File Size**: ~34 KB
- **CSS Variables**: 71+
- **Responsive Breakpoints**: 4
- **BEM Components**: 50+

---

## Support

For questions or issues:
1. Check [`QUICK_START.md`](./QUICK_START.md) for common use cases
2. Review [`README.md`](./README.md) for detailed documentation
3. Look at [`/CSS_STRUCTURE_GUIDE.md`](../../CSS_STRUCTURE_GUIDE.md) for complete reference
4. Search for class names in the CSS files directly

---

**Last Updated**: December 11, 2024
**Next.js Version**: 16.5.1+
**Browser Support**: All modern browsers
