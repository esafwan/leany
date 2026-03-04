# Linear Design System - Evidence-Based Documentation

> **Comprehensive technical analysis of Linear's design system**  
> **Based on:** Direct screenshot analysis, video inspection, and DOM observation  
> **Date:** March 2026

---

## Quick Reference: Key Token Values

### Colors (Light Mode)
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg-primary` | `#FFFFFF` | Main content background |
| `--color-bg-sidebar` | `#F9FAFB` | Sidebar background |
| `--color-bg-hover` | `#F3F4F6` | Hover states |
| `--color-accent-primary` | `#5E6AD2` | Primary buttons, active states |
| `--color-text-primary` | `#111827` | Headings, primary text |
| `--color-text-secondary` | `#6B7280` | Secondary text |
| `--color-text-muted` | `#9CA3AF` | Placeholders, disabled |
| `--color-border` | `#E5E7EB` | Default borders |

### Typography
- **Font:** Inter, system-ui fallback
- **Scale:** 12px (caption) → 13px (body/buttons) → 14px (base) → 15px (section) → 18px (modal title)
- **Weights:** 400 (normal), 500 (medium/UI), 600 (semibold/headings)

### Spacing (4px grid)
`4px → 8px → 12px → 16px → 20px → 24px → 32px → 40px → 48px`

### Border Radius
`4px (sm) → 6px (md) → 8px (lg) → 12px (xl) → 9999px (full)`

### Shadows
| Level | Usage |
|-------|-------|
| `sm` | Buttons, inputs |
| `md` | Dropdowns, popovers |
| `lg` | Cards |
| `xl` | Modals |
| `2xl` | Command palette |

### Layout
- **Sidebar:** 240px
- **Detail Panel:** 320px
- **Issue Row Height:** 40px
- **Modal Width:** 640px (standard), 480px (small)
- **Board Card Width:** ~280px
