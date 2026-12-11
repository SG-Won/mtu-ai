# CSS Module Quick Start

## Import Styles in Your Components

### Option 1: Common Utilities (Most Used)
```tsx
import styles from '@/app/styles/common.module.css';

export function MyComponent() {
  return (
    <button className={styles.buttonPrimary}>
      Click me
    </button>
  );
}
```

### Option 2: Layout Structures
```tsx
import styles from '@/app/styles/layouts.module.css';

export function MyPage() {
  return (
    <div className={styles.pageContainer}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>My Page</h1>
      </div>
    </div>
  );
}
```

### Option 3: Both in One Component
```tsx
import commonStyles from '@/app/styles/common.module.css';
import layoutStyles from '@/app/styles/layouts.module.css';

export function MySection() {
  return (
    <div className={layoutStyles.pageContent}>
      <h2 className={`${commonStyles.textMd} ${commonStyles.fontSemibold}`}>
        Section Title
      </h2>
      <button className={commonStyles.buttonPrimary}>
        Action
      </button>
    </div>
  );
}
```

---

## Most Common Classes to Use

### Flexbox Layout
```tsx
// Horizontal flex with centered items
<div className={styles.flex}>Content</div>

// Vertical flex (column)
<div className={styles.flexCol}>Content</div>

// Centered both ways
<div className={styles.flexCenter}>Content</div>

// Space between
<div className={styles.flexBetween}>
  <span>Left</span>
  <span>Right</span>
</div>
```

### Spacing
```tsx
// Gap between items
<div className={`${styles.flex} ${styles.gapMd}`}>
  <div>Item 1</div>
  <div>Item 2</div>
</div>

// Padding
<div className={styles.pLg}>Padded content</div>

// Margin
<div className={styles.mbXl}>Content with bottom margin</div>
```

### Buttons
```tsx
<button className={styles.buttonPrimary}>Primary</button>
<button className={styles.buttonSecondary}>Secondary</button>
<button className={styles.buttonText}>Text</button>

// With size modifier
<button className={`${styles.buttonPrimary} ${styles.buttonSmall}`}>
  Small Primary
</button>
```

### Cards
```tsx
<div className={styles.card}>
  <div className={styles.cardHeader}>
    <h3 className={styles.cardHeaderTitle}>Title</h3>
  </div>
  <div className={styles.cardContent}>
    Your content here
  </div>
  <div className={styles.cardFooter}>
    <button className={styles.buttonSecondary}>Cancel</button>
    <button className={styles.buttonPrimary}>Save</button>
  </div>
</div>
```

### Text Colors
```tsx
<p className={styles.textPrimary}>Primary text</p>
<p className={styles.textMuted}>Secondary text</p>
<p className={styles.textSuccess}>Success message</p>
<p className={styles.textWarning}>Warning message</p>
<p className={styles.textDisabled}>Disabled text</p>
```

### Text Sizes
```tsx
<p className={styles.textSm}>Small</p>
<p className={styles.textBase}>Base (default)</p>
<p className={styles.textMd}>Medium</p>
<p className={styles.textLg}>Large</p>
<p className={styles.text2xl}>Extra Large</p>
```

### Forms
```tsx
<div className={styles.formGroup}>
  <label className={styles.label}>
    Email
    <span className={styles.labelRequired}></span>
  </label>
  <input className={styles.input} type="email" />
  <div className={styles.formHelperText}>Helper text</div>
</div>
```

### Badges
```tsx
<span className={styles.badgeSuccess}>Active</span>
<span className={styles.badgeWarning}>Warning</span>
<span className={styles.badgePrimary}>Primary</span>
```

### Rounded Corners
```tsx
<div className={styles.roundedSm}>Slightly rounded</div>
<div className={styles.roundedMd}>Medium rounded</div>
<div className={styles.roundedLg}>Large rounded</div>
<div className={styles.roundedFull}>Fully rounded</div>
```

### Shadows
```tsx
<div className={styles.shadowCard}>Card shadow</div>
<div className={styles.shadowMd}>Medium shadow</div>
<div className={styles.shadowLg}>Large shadow</div>
```

---

## CSS Variables for Custom Styling

If you need custom CSS beyond the utilities, use CSS variables:

```css
/* In your custom CSS file */
.myCustomElement {
  color: var(--color-primary);
  background-color: var(--color-surface);
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-card);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  transition: all var(--transition-normal);
}

.myCustomElement:hover {
  color: var(--color-primary-hover);
  box-shadow: var(--shadow-md);
}
```

---

## Common Patterns

### Header with Actions
```tsx
<div className={`${styles.flex} ${styles.flexBetween} ${styles.pLg}`}>
  <h2 className={`${styles.textMd} ${styles.fontSemibold}`}>Title</h2>
  <button className={styles.buttonPrimary}>Action</button>
</div>
```

### Card with Badge
```tsx
<div className={styles.card}>
  <div className={`${styles.flex} ${styles.flexBetween}`}>
    <h3 className={styles.cardHeaderTitle}>Title</h3>
    <span className={styles.badgeSuccess}>Active</span>
  </div>
  <div className={styles.cardContent}>Content</div>
</div>
```

### Two Column Form
```tsx
<div className={styles.formRow}>
  <div className={styles.formColumn}>
    <div className={styles.formGroup}>
      <label className={styles.label}>First Name</label>
      <input className={styles.input} type="text" />
    </div>
  </div>
  <div className={styles.formColumn}>
    <div className={styles.formGroup}>
      <label className={styles.label}>Last Name</label>
      <input className={styles.input} type="text" />
    </div>
  </div>
</div>
```

### Alert Box
```tsx
<div className={styles.alertInfo}>
  <div className={styles.alertIcon}>ℹ️</div>
  <div className={styles.alertContent}>
    <h4 className={styles.alertTitle}>Info</h4>
    <p className={styles.alertMessage}>Details here</p>
  </div>
</div>
```

---

## Responsive Classes

Hide/show elements on specific screen sizes:

```tsx
// Hide on mobile, show on desktop
<div className={styles.hideOnMobile}>
  Desktop only content
</div>

// Hide on desktop, show on mobile
<div className={styles.hideOnDesktop}>
  Mobile only content
</div>

// Responsive grid
<div className={styles.gridLayout2Col}>
  {/* 2 columns on desktop, 1 on mobile */}
</div>
```

---

## Troubleshooting

### "Class not found" error
Make sure you're importing the right module:
```tsx
// ❌ Wrong - doesn't use CSS Modules
<button className="buttonPrimary">Click</button>

// ✅ Correct
import styles from '@/app/styles/common.module.css';
<button className={styles.buttonPrimary}>Click</button>
```

### Styles not applying
Check that:
1. You imported the correct CSS file
2. You're using the class name from the import (e.g., `styles.buttonPrimary`)
3. The class name is spelled correctly (camelCase, not kebab-case)

### Need a different color/size?
Use CSS variables in your custom CSS:
```css
.myButton {
  background-color: var(--color-primary-hover);
  padding: var(--spacing-xl);
  font-size: var(--font-size-lg);
}
```

---

## Next Steps

1. **Review the available classes**: Look through the files to see what's available
2. **Start using in components**: Replace inline styles with CSS Module classes
3. **Read detailed docs**: See `/app/styles/README.md` for more examples
4. **Quick reference**: Check `/CSS_STRUCTURE_GUIDE.md` for all options

---

## File Structure
```
/app/styles/
├── variables.css           # Global CSS variables
├── common.module.css       # Component utilities
├── layouts.module.css      # Layout patterns
├── README.md              # Detailed documentation
└── QUICK_START.md         # This file
```

---

**For more details**, see `/app/styles/README.md` or `/CSS_STRUCTURE_GUIDE.md`
