# DESIGN

> Design system reference. See `.ai/02-design.md` for rules.
> Theme: **Cloudflare Classic Light** (see ADR-0006).

## Typography
- **Family:** `Inter` (primary), `JetBrains Mono` (code/data values)
- **Scale:**
  - `--font-size-xs`: 11px (labels, badges)
  - `--font-size-sm`: 13px (secondary text, captions)
  - `--font-size-base`: 14px (body)
  - `--font-size-md`: 15px (card titles)
  - `--font-size-lg`: 17px (section titles)
  - `--font-size-xl`: 20px
  - `--font-size-2xl`: 24px (page headers)
- **Weights:** 400 (body), 500 (labels/links), 600 (titles), 700 (page headers/logo)
- **Line-height:** 1.5 (body), 1.2 (headings)

## Color tokens
### Surfaces
| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#f6f6f6` | Main content background |
| `--sidebar-bg` | `#ffffff` | Sidebar |
| `--card-bg` | `#ffffff` | Cards, inputs |
| `--surface-2` | `#f0f0f0` | Hover states, subtle fills |
| `--surface-3` | `#e8e8e8` | Active/pressed states |

### Borders
| Token | Value | Usage |
|-------|-------|-------|
| `--border` | `#e1e1e1` | Default borders |
| `--border-strong` | `#cdcdcd` | Input/button borders |
| `--border-focus` | `#f38020` | Focus ring border |

### Text
| Token | Value | Usage |
|-------|-------|-------|
| `--text` | `#1e1e1e` | Primary text |
| `--text-secondary` | `#4a4a4a` | Table cells |
| `--text-muted` | `#6b6b6b` | Captions, labels |
| `--text-dim` | `#9a9a9a` | Placeholders, timestamps |
| `--text-inverse` | `#ffffff` | On accent backgrounds |

### Brand — Cloudflare orange
| Token | Value | Usage |
|-------|-------|-------|
| `--accent` | `#f38020` | Primary buttons, links, active nav |
| `--accent-hover` | `#dd6a1f` | Button hover |
| `--accent-active` | `#c25e1a` | Button pressed, active text |
| `--accent-light` | `#fff4e8` | Active nav background, badge fill |
| `--accent-lighter` | `#fffaf3` | Callout background |
| `--accent-border` | `#f9b774` | Accent-tinted borders |

### Semantic
| Token | Value | Light | Border |
|-------|-------|-------|--------|
| `--success` | `#00a55c` | `#e6f7ee` | `#66d6a3` |
| `--warning` | `#f5a623` | `#fef5e6` | `#f9cd80` |
| `--error` | `#eb3b3b` | `#fdeaea` | `#f29c9c` |
| `--info` | `#2d7ff9` | `#e8f1fe` | `#8ab8f9` |

## Spacing scale
4px base: `--space-1` (4) · `--space-2` (8) · `--space-3` (12) · `--space-4` (16) · `--space-5` (20) · `--space-6` (24) · `--space-8` (32) · `--space-10` (40)

## Grid & breakpoints
- Sidebar: fixed 248px (`--sidebar-width`)
- Content max-width: 1280px
- `.grid-2`: 2 columns → 1 at ≤900px
- `.grid-3`: 3 columns → 1 at ≤768px
- Mobile sidebar toggle at ≤768px

## Radius tokens
- `--radius-sm`: 3px
- `--radius`: 4px (inputs, buttons)
- `--radius-md`: 6px (cards)
- `--radius-lg`: 8px
- `--radius-pill`: 999px (badges, chips)

## Shadow tokens
- `--shadow-xs`: `0 1px 1px rgba(0,0,0,0.04)` (cards at rest)
- `--shadow-sm`: `0 1px 2px rgba(0,0,0,0.06)` (cards on hover)
- `--shadow-md`: `0 2px 6px rgba(0,0,0,0.08)`
- `--shadow-lg`: `0 4px 12px rgba(0,0,0,0.10)` (mobile sidebar)
- `--shadow-focus`: `0 0 0 3px rgba(243,128,32,0.25)` (focus ring)

## Motion tokens
- `--transition-fast`: 120ms cubic-bezier(0.4, 0, 0.2, 1)
- `--transition`: 160ms cubic-bezier(0.4, 0, 0.2, 1)
- `--transition-slow`: 240ms cubic-bezier(0.4, 0, 0.2, 1)

## Components
See `docs/COMPONENTS.md` for the catalog. Key classes:
- `.card` — white surface with border + subtle shadow
- `.callout` — accent-tinted highlight panel (replaces old glass-card)
- `.search-panel` — primary search surface (replaces old search-glass)
- `.btn` / `.btn-secondary` / `.btn-ghost` / `.btn-sm` / `.btn-lg`
- `.badge` + variants: `badge-success`, `badge-warning`, `badge-error`, `badge-muted`, `badge-accent`, `badge-info`
- `.stat-card` / `.stats-row`
- `.table-wrap` — horizontal scroll container for tables
- `.alert` + variants: `alert-error`, `alert-warning`, `alert-info`
- `.notice` — inline hint box
- `.empty` + `.empty-icon` — empty state
- `.chip` / `.chip-row` — example query chips
- `.breadcrumb` / `.breadcrumb-separator` / `.breadcrumb-current`
- `.history-item` / `.history-list`
- `.tag-list`

## States
Every interactive surface designs for: loading, empty, error, success, disabled, focus.

## DESIGN LOCK
The approved design language is **Cloudflare Classic Light** (ADR-0006). It must be preserved.
Improvements allowed: accessibility, responsiveness, spacing, usability, performance, content clarity.

## Accessibility
Target WCAG 2.2 AA. Focus rings use `--shadow-focus`. Color contrast meets AA for all text on light surfaces.
