# Theme System & Style Guide

This guide explains how to use the centralized theme system and common styles in this project.

## Quick Start

Import theme utilities in your component:

```typescript
import { COLORS, SPACING, commonStyles } from "@/src/theme";
```

## Color System

All colors are defined in `src/theme/colors.ts` with a comprehensive Material Design palette.

### Usage Examples

```typescript
import { COLORS } from '@/src/theme';

// Basic colors
<View style={{ backgroundColor: COLORS.primary }}>
<Text style={{ color: COLORS.text }}>Hello</Text>

// Semantic colors
<Text style={{ color: COLORS.success }}>Success message</Text>
<Text style={{ color: COLORS.danger }}>Error message</Text>

// Shade variants (50-900)
<View style={{ backgroundColor: COLORS.primary50 }}> {/* Lightest */}
<View style={{ backgroundColor: COLORS.primary500 }}> {/* Base color */}
<View style={{ backgroundColor: COLORS.primary900 }}> {/* Darkest */}
```

### Available Color Groups

- **Primary**: `primary`, `primary50-900`
- **Secondary**: `secondary`, `secondary50-900`
- **Semantic**: `success`, `warning`, `danger`, `info` (each with 50-900)
- **Grays**: `gray50-900`, `white`, `black`
- **Brand Colors**: `red`, `pink`, `purple`, `blue`, `green`, `yellow`, `orange`, etc.

## Spacing System

Spacing values are defined in `src/theme/spacing.ts` with both semantic and numeric scales.

### Semantic Spacing

```typescript
import { SPACING } from "@/src/theme";

SPACING.xs; // 4px  - extra small
SPACING.sm; // 8px  - small
SPACING.md; // 16px - medium
SPACING.lg; // 24px - large
SPACING.xl; // 32px - extra large
SPACING.xxl; // 40px - double extra large
SPACING.xxxl; // 48px - triple extra large
```

### Numeric Spacing

```typescript
// Direct numeric values (0, 1, 2, 3, ... 64)
SPACING[0]; // 0px
SPACING[4]; // 16px
SPACING[8]; // 32px
SPACING[16]; // 64px
```

## Common Styles

Common reusable styles are in `src/theme/commonStyles.ts`. These provide pre-built style objects for common UI patterns.

### Container Styles

```typescript
import { commonStyles } from '@/src/theme';

// Basic container (flex 1 with background)
<View style={commonStyles.container} />

// Container with padding
<View style={commonStyles.containerPadded} />

// Large padding container
<View style={commonStyles.containerWithPaddingLarge} />

// Screen container (best for full screens)
<View style={commonStyles.screenContainer} />
```

### Card Styles

```typescript
// Basic card
<View style={commonStyles.card} />

// Card with padding
<View style={commonStyles.cardPadded} />

// Card with padding and margin
<View style={commonStyles.cardWithMargin} />
```

### Button Styles

```typescript
// Primary button
<TouchableOpacity style={commonStyles.primaryButton}>
  <Text style={commonStyles.buttonText}>Save</Text>
</TouchableOpacity>

// Secondary button
<TouchableOpacity style={commonStyles.secondaryButton}>
  <Text style={commonStyles.buttonText}>Cancel</Text>
</TouchableOpacity>

// Danger button
<TouchableOpacity style={commonStyles.dangerButton}>
  <Text style={commonStyles.buttonText}>Delete</Text>
</TouchableOpacity>

// Outline button
<TouchableOpacity style={commonStyles.outlineButton}>
  <Text style={commonStyles.outlineButtonText}>Learn More</Text>
</TouchableOpacity>
```

### Text Styles

```typescript
// Heading styles
<Text style={commonStyles.heading1}>Main Title</Text>
<Text style={commonStyles.heading2}>Section Title</Text>
<Text style={commonStyles.heading3}>Subsection</Text>
<Text style={commonStyles.heading4}>Card Title</Text>
<Text style={commonStyles.heading5}>Label</Text>
<Text style={commonStyles.heading6}>Subtext</Text>

// Body text
<Text style={commonStyles.bodyLarge}>Large body text</Text>
<Text style={commonStyles.bodyMedium}>Medium body text</Text>
<Text style={commonStyles.bodySmall}>Small body text</Text>

// Labels and captions
<Text style={commonStyles.labelLarge}>Form label</Text>
<Text style={commonStyles.caption}>Helper text</Text>
```

### Input Styles

```typescript
// Standard input
<TextInput style={commonStyles.input} />

// Input with error state
<TextInput style={commonStyles.inputWithError} />

// Large input
<TextInput style={commonStyles.inputLarge} />
```

### Dropdown Styles

```typescript
<Dropdown
  style={commonStyles.dropdown}
  containerStyle={commonStyles.dropdownContainer}
  placeholderStyle={commonStyles.dropdownPlaceholder}
  selectedTextStyle={commonStyles.dropdownSelected}
  {...otherProps}
/>
```

### Layout & Flexbox

```typescript
// Flex rows
<View style={commonStyles.flexRow}>      {/* flex-direction: row, centered */}
<View style={commonStyles.flexBetween}> {/* row with space-between */}
<View style={commonStyles.flexAround}>  {/* row with space-around */}
<View style={commonStyles.flexEvenly}>  {/* row with space-evenly */}

// Flex columns
<View style={commonStyles.flexColumn}> {/* flex-direction: column */}
<View style={commonStyles.flexCenter}> {/* centered both axes */}

// Fill space
<View style={commonStyles.flex1} />
```

## Spacing Utilities

Common spacing classes for margins and padding:

### Margin Utilities

```typescript
// All sides
<View style={commonStyles.m4} />  // margin: 16px
<View style={commonStyles.m8} />  // margin: 32px

// Horizontal (left & right)
<View style={commonStyles.mx4} /> // marginHorizontal: 16px
<View style={commonStyles.mx6} /> // marginHorizontal: 24px

// Vertical (top & bottom)
<View style={commonStyles.my4} /> // marginVertical: 16px
<View style={commonStyles.my8} /> // marginVertical: 32px

// Individual sides
<View style={commonStyles.mt4} /> // marginTop: 16px
<View style={commonStyles.mb4} /> // marginBottom: 16px
<View style={commonStyles.ml4} /> // marginLeft: 16px
<View style={commonStyles.mr4} /> // marginRight: 16px
```

### Padding Utilities

```typescript
// All sides
<View style={commonStyles.p4} />  // padding: 16px
<View style={commonStyles.p8} />  // padding: 32px

// Horizontal (left & right)
<View style={commonStyles.px4} /> // paddingHorizontal: 16px
<View style={commonStyles.px6} /> // paddingHorizontal: 24px

// Vertical (top & bottom)
<View style={commonStyles.py4} /> // paddingVertical: 16px
<View style={commonStyles.py8} /> // paddingVertical: 32px

// Individual sides
<View style={commonStyles.pt4} /> // paddingTop: 16px
<View style={commonStyles.pb4} /> // paddingBottom: 16px
<View style={commonStyles.pl4} /> // paddingLeft: 16px
<View style={commonStyles.pr4} /> // paddingRight: 16px
```

## Border Radius

```typescript
<View style={commonStyles.rounded} />    // borderRadius: 4px
<View style={commonStyles.roundedMd} />  // borderRadius: 8px
<View style={commonStyles.roundedLg} />  // borderRadius: 12px
<View style={commonStyles.roundedXl} />  // borderRadius: 16px
<View style={commonStyles.roundedFull} /> // borderRadius: 999px (circle)
```

## Best Practices

### 1. Use Common Styles When Possible

```typescript
// ✅ Good - Reuses tested styles
<TouchableOpacity style={commonStyles.primaryButton}>
  <Text style={commonStyles.buttonText}>Save</Text>
</TouchableOpacity>

// ❌ Avoid - Duplicates existing styles
<TouchableOpacity style={{
  backgroundColor: COLORS.primary,
  padding: SPACING.md,
  borderRadius: 10,
  alignItems: 'center',
}}>
```

### 2. Combine Common Styles with Spread Operator

```typescript
const styles = StyleSheet.create({
  myButton: {
    ...commonStyles.primaryButton,
    marginTop: SPACING.lg, // Override/add properties
  },
});
```

### 3. Use Component-Specific Local Styles Only for Unique Patterns

```typescript
const styles = StyleSheet.create({
  container: {
    ...commonStyles.containerPadded,
  },

  // Only unique, component-specific styles
  customBadge: {
    position: "absolute",
    top: -8,
    right: -8,
    backgroundColor: COLORS.danger,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
});
```

### 4. Use Spacing Utilities for Consistent Layouts

```typescript
<View style={[commonStyles.flexBetween, commonStyles.mb4]}>
  <Text style={commonStyles.heading6}>Title</Text>
  <Button />
</View>
```

### 5. Compose Multiple Utilities

```typescript
<View style={[
  commonStyles.flexRow,
  commonStyles.p4,
  commonStyles.rounded,
  { backgroundColor: COLORS.white }
]} />
```

## Spacing Cheatsheet

| Value | Pixel | Use Case                          |
| ----- | ----- | --------------------------------- |
| xs    | 4px   | Tiny gaps, icon spacing           |
| sm    | 8px   | Small gaps, adjacent items        |
| md    | 16px  | Default padding, standard spacing |
| lg    | 24px  | Larger sections, main spacing     |
| xl    | 32px  | Large sections, screen padding    |
| xxl   | 40px  | Top/bottom screen padding         |
| xxxl  | 48px  | Large header areas                |

## File Structure

```
src/theme/
├── colors.ts          # All color definitions
├── spacing.ts         # Spacing scale (4px units)
├── typography.ts      # Font sizes and weights
├── commonStyles.ts    # Reusable StyleSheet objects
├── globalStyles.ts    # Legacy globals (import from here)
└── index.ts          # Central export point
```

## Migration Guide

If updating existing components to use common styles:

1. Import `commonStyles` at the top
2. Replace inline styles with common style references
3. Use spread operator to extend common styles
4. Test on target devices
5. Adjust component-specific overrides as needed

## Performance Tips

- Common styles are memoized via `StyleSheet.create()`
- Combining styles with array/spread is efficiently handled
- Avoid creating styles inside render functions
- Use `commonStyles` to reduce bundle size

## Accessibility

All text styles include appropriate line heights for readability. Button styles have sufficient touch targets (48px minimum height). Color combinations meet WCAG contrast requirements.
