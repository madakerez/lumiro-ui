# Lumiro Design System

Dual-framework component library for **Lumiro**. 

49 components, visually identical across Angular and React. Dusty Rose brand theme with dark mode support.

## Storybooks

- **Angular:** [storybook.azerek.dev](https://storybook.azerek.dev)
- **React:** [storybook-react.azerek.dev](https://storybook-react.azerek.dev)

## Tech Stack

**Angular:** Spartan Brain, Angular CDK, Tiptap Angular, Spartan Sonner, Lucide Angular, Storybook + Webpack

**React:** Radix UI, @dnd-kit, Tiptap React, Sonner, Lucide React, Storybook + Vite

**Shared:** SCSS + CSS Custom Properties (--lui-* tokens), no Tailwind

## Components (49)

| Category | Components |
|----------|-----------|
| Primitives (15) | Button, Input, Textarea, Label, Checkbox, Switch, Avatar, Badge, Separator, Icon, Spinner, Progress, Rating, Skeleton, Logo |
| Composites (8) | Card, Alert, Breadcrumb, FormField, EmptyState, StageIndicator, Timeline, StatCard |
| Interactive (12) | Accordion, Tabs, Dialog, AlertDialog, Popover, Sheet, Menu, Select, Combobox, RadioGroup, Tooltip, Toast |
| Form (4) | FileUpload, DatePicker, MultiSelect, RichTextEditor |
| Data Display (2) | DataTable, KanbanBoard |
| Layout (5) | AppShell, Sidebar, Header, PageLayout, Container |
| Domain (3) | CandidateCard, JobCard, Illustrations |

## Design Tokens

All styling via `--lui-*` CSS custom properties:

- **Brand:** Dusty Rose #8B5A7C, Warm Orange accent #D4956A
- **Typography:** Newsreader (serif headings), Inter (body), JetBrains Mono (code)
- **Neutrals:** Warm Stone palette (50-900)
- **Theming:** Light (default) + Dark mode via `.dark` class
- **Spacing:** 4px base unit scale
- **Radius:** Organic/soft (6-20px)

## Structure

```
angular/          # @lumiro/ui - Angular component library
  src/
    lib/          # 49 component directories
    styles/       # Shared design tokens & themes
  .storybook/     # Angular Storybook config

react/            # @lumiro/react-ui - React component library
  src/
    lib/          # 49 component directories
    styles/       # Shared design tokens (same as Angular)
  .storybook/     # React Storybook config
```

## License

Private - Lumiro
