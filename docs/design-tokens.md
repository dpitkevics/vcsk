# Design System - Design Tokens

This document is the source of truth for the project's visual design.
When building UI, reference these values - they match the live design system page.

## Colors

### Brand Colors

| Name          | CSS Variable          | Tailwind Class   | Hex Value                |
| ------------- | --------------------- | ---------------- | ------------------------ |
| Primary       | `--color-primary-500` | `bg-primary-500` | `{{colors.primary.500}}` |
| Primary Light | `--color-primary-400` | `bg-primary-400` | `{{colors.primary.400}}` |
| Primary Dark  | `--color-primary-600` | `bg-primary-600` | `{{colors.primary.600}}` |
| Accent        | `--color-accent-500`  | `bg-accent-500`  | `{{colors.accent.500}}`  |

### Semantic Colors

| Purpose | Tailwind Class              | Use For                          |
| ------- | --------------------------- | -------------------------------- |
| Success | `text-semantic-success-500` | Confirmations, completed actions |
| Warning | `text-semantic-warning-500` | Cautions, important notices      |
| Error   | `text-semantic-error-500`   | Errors, destructive actions      |
| Info    | `text-semantic-info-500`    | Informational messages           |

### Neutral Colors

| Name       | Tailwind Class          | Use For                      |
| ---------- | ----------------------- | ---------------------------- |
| Background | `bg-background`         | Page backgrounds             |
| Foreground | `text-foreground`       | Primary text                 |
| Muted      | `text-muted-foreground` | Secondary text, placeholders |
| Border     | `border-border`         | Borders, dividers            |
| Card       | `bg-card`               | Card backgrounds             |

## Typography

### Font Families

| Purpose          | Font Name                | Tailwind Class |
| ---------------- | ------------------------ | -------------- |
| Display/Headings | `Inter` | `font-display` |
| Body Text        | `Inter`    | `font-body`    |
| Monospace/Code   | `JetBrains Mono`    | `font-mono`    |

### Font Sizes

| Name | Size | Tailwind Class | Use For                  |
| ---- | ---- | -------------- | ------------------------ |
| xs   | 12px | `text-xs`      | Fine print, labels       |
| sm   | 14px | `text-sm`      | Secondary text, captions |
| base | 16px | `text-base`    | Body text                |
| lg   | 18px | `text-lg`      | Emphasized body          |
| xl   | 20px | `text-xl`      | Small headings           |
| 2xl  | 24px | `text-2xl`     | Section headings         |
| 3xl  | 30px | `text-3xl`     | Page headings            |
| 4xl  | 36px | `text-4xl`     | Hero headings            |

## Spacing

Uses 4px base unit:

| Tailwind        | Pixels | Use For               |
| --------------- | ------ | --------------------- |
| `p-1` / `m-1`   | 4px    | Tight spacing         |
| `p-2` / `m-2`   | 8px    | Compact spacing       |
| `p-4` / `m-4`   | 16px   | Default spacing       |
| `p-6` / `m-6`   | 24px   | Comfortable spacing   |
| `p-8` / `m-8`   | 32px   | Section spacing       |
| `p-12` / `m-12` | 48px   | Large section spacing |

## Border Radius

| Tailwind Class | Pixels | Use For                   |
| -------------- | ------ | ------------------------- |
| `rounded-sm`   | 4px    | Subtle rounding           |
| `rounded`      | 6px    | Default (buttons, inputs) |
| `rounded-md`   | 8px    | Cards, containers         |
| `rounded-lg`   | 12px   | Modal, prominent cards    |
| `rounded-xl`   | 16px   | Large featured elements   |
| `rounded-full` | 9999px | Pills, avatars            |

## Shadows

| Tailwind Class | Use For                        |
| -------------- | ------------------------------ |
| `shadow-xs`    | Subtle depth (inputs on focus) |
| `shadow-sm`    | Light elevation (cards)        |
| `shadow-md`    | Medium elevation (dropdowns)   |
| `shadow-lg`    | High elevation (modals)        |
| `shadow-xl`    | Highest elevation (popovers)   |

---

## Quick Reference for AI

When the user says... use this:

| User Says          | Tailwind Class                         |
| ------------------ | -------------------------------------- |
| "brand color"      | `bg-primary-500` or `text-primary-500` |
| "accent color"     | `bg-accent-500` or `text-accent-500`   |
| "success/green"    | `text-semantic-success-500`            |
| "error/red"        | `text-semantic-error-500`              |
| "muted/gray text"  | `text-muted-foreground`                |
| "card background"  | `bg-card`                              |
| "rounded corners"  | `rounded-md` (default)                 |
| "more rounded"     | `rounded-lg` or `rounded-xl`           |
| "subtle shadow"    | `shadow-sm`                            |
| "prominent shadow" | `shadow-lg`                            |


