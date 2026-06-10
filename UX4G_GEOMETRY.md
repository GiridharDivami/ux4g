# UX4G 2.0 — Canonical geometry (extracted from `ux4g-min.css` v2.0.8)

The exact dimensions every component must match. Values are pulled verbatim
from the official UX4G web kit stylesheet. Tailwind equivalents reference the
project tokens in `src/index.css`.

## Global rhythm

- **Spacing scale** (Bootstrap spacers 0–5): `0, .25rem, .5rem, 1rem, 1.5rem, 3rem`
  → Tailwind `0, 1, 2, 4, 6, 12` (the default 4px scale already matches).
- **Gutter** (card/modal/alert/list body padding): `1rem` → `p-gutter` / `p-4`.
- **Control radius (default):** `0.5rem` → `rounded-lg` (Button, Input, Select,
  Card, Modal, Offcanvas, Dropdown, Popover, Toast).
- **Secondary radius:** `0.375rem` → `rounded-md` (Badge, Accordion, Nav/Tabs,
  Pagination, ListGroup container).
- **Small radius:** `0.25rem` → `rounded-sm` (Alert, Tooltip, `sm` controls).
- **Pill radius:** Progress/track `5rem`, chips/badges pill `6.25rem`.
- **Focus ring:** `box-shadow: 0 0 0 4px rgba(97,58,245,.5)` → `shadow-focus`
  utility (with `border-primary` on inputs). Replace `ring-*` usage.
- **Borders:** general `1px #dee2e6` (`border-border`); **form controls
  `1px #C6C6C6`** (`border-input`); checkbox/radio `1px #868686`.

## Elevation tokens

| Token | Value |
|---|---|
| `shadow-btn` | `0 1px 2px rgba(0,0,0,.3), 0 1px 3px 1px rgba(0,0,0,.15)` |
| `shadow-dropdown` | `0 .5rem 1rem rgba(0,0,0,.15)` (dropdown, popover) |
| `shadow-modal` | `0 .125rem .25rem rgba(0,0,0,.075)` |
| `shadow-toast` | `0 4px 6px -2px rgba(33,33,33,.03), 0 12px 16px -4px rgba(33,33,33,.08)` |
| `shadow-focus` | `0 0 0 4px rgba(97,58,245,.5)` |

## Per-component spec

| Component | Padding (y x) | Font | Radius | Border / notes |
|---|---|---|---|---|
| **Button** md | `.625rem 1.5rem` | `1rem` / lh 1.25 / w400 | `.5rem` (lg) | 1px; `shadow-btn`; focus `shadow-focus` |
| Button sm | `.25rem .5rem` | `.875rem` | `.25rem` (sm) | |
| Button lg | `.75rem 1.5rem` | `1rem` | `.25rem` | |
| **Input** (.form-control) | `.6rem .75rem` | `1rem` / lh 1.5 | `.5rem` | 1px `#C6C6C6`; focus border `#613AF5` + `shadow-focus` |
| Input sm | `.25rem .5rem` (min-h `calc(1.5em+.5rem+2px)`) | `.875rem` | `.25rem` | |
| Input lg | `.5rem 1rem` (min-h `calc(1.5em+1rem+2px)`) | `1.25rem` | `.5rem` | |
| **Select** (.form-select) | `.6rem 2.25rem .6rem .75rem` | `1rem` | `.5rem` | chevron right `.75rem` |
| **Checkbox/Radio** | size `1.125em`, mt `.25em` | — | check `.25rem` / radio 50% | 1px `#868686`; checked bg `#613AF5` |
| **Card** | spacer `1rem`; cap `1rem` | — | `.5rem` | 1px; inner `calc(.5rem - 1px)` |
| **Badge** | `.35em .61em` | `.75em` w400 | `.375rem` | pill option `6.25rem` |
| **Alert** | `1rem` | inherit | `.25rem` | 1px; mb `1rem` |
| **Dropdown menu** | py `.5rem`, item `.25rem 1rem` | `1rem` | `.5rem` | min-w `10rem`; `shadow-dropdown` |
| **Modal** | body/header/footer `1rem` | — | `.5rem` | width `500px`; `shadow-modal` |
| **Offcanvas** | `1rem` | — | 0 (panel) | width `400px`, top/bottom `30vh`; 1px |
| **Nav-tabs** | link `var` / fs `14px` | `14px` | `.375rem` | border-bottom 1px `#dee2e6`; active bg `#fff` |
| **Nav-pills** | — | — | `.375rem` | active bg `#613AF5`, color `#fff` |
| **Accordion button** | `1rem 1.25rem` | `1rem` | `.375rem` (container) | 1px; chevron rotates |
| **List-group item** | `.5rem 1rem` | — | container `.375rem` (non-flush) | hover bg `#F4F5F5`, active bg `#DFE0E2` |
| **Breadcrumb** | item-x `.5rem` | — | — | divider color `#727272`, active `#1C1D1F`, mb `1rem` |
| **Pagination** | `.375rem .75rem` | `1rem` | `.375rem` | 1px `#dee2e6`; hover bg `#e9ecef` |
| **Close button** | `.5em` (box `1.5em`) | — | — | X icon |
| **Tooltip** | `.25rem .5rem` | `.875rem` | `.25rem` | bg `#212121` (gray-dark), color `#fff`, max-w `200px` |
| **Popover** | header/body `1rem` | `.875rem` | `.5rem` | max-w `276px`; `shadow-dropdown` |
| **Toast** | `.75rem` | `.875rem` | `.5rem` | max-w `350px`; border `#ddd`; `shadow-toast` |
| **Progress** | — | `.75rem` | `5rem` (pill) | height `.5rem`; track `#e9ecef`; bar `#613AF5` |
| **Spinner** | — | — | 50% | sizes follow `--bs-spinner-width` (`2rem`, sm `1rem`) |
| **Chips** | follow Badge/`.5rem 1rem` for md | `.875rem` | pill `6.25rem` | removable X |
| **Stepper** | — | — | circle 50% | connector 1px/2px |
