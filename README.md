# Boardsmith Tables

A world-class, block-based table editor for professional board reporting, built with modern React ecosystem.

## Overview

This prototype demonstrates a professional table component where users can seamlessly insert, edit, and format tables alongside rich text, transforming raw data (P&L, KPIs, etc.) into board-ready presentations.

## Tech Stack

- **Next.js 14** - App Router with TypeScript
- **Tiptap** - Rich text editor with block-based architecture
- **TanStack Table** - Headless table logic and virtualization
- **Shadcn/UI** - Beautiful, customizable components
- **Tailwind CSS** - Utility-first styling with gray palette
- **PapaParse** - CSV parsing for imports
- **Zod** - Schema validation for data types
- **Framer Motion** - Smooth animations
- **Lucide React** - Icon library

## Features

### Core Functionality
- ✅ Insert tables via `/table` slash command
- ✅ Click-to-edit cells with Excel-like navigation (Tab, Enter)
- ✅ Copy-paste from Excel/Google Sheets
- ✅ Drag-drop CSV file import
- ✅ Add/remove rows and columns
- ✅ Presentation mode toggle (hides editing UI)

### User Experience
- Clean, professional styling with monochrome gray palette
- Contextual toolbar for table actions
- Keyboard-first navigation
- Visual feedback during drag-drop
- Alternating row colors in presentation mode

## Getting Started

### Install Dependencies

```bash
pnpm install
```

### Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Insert a Table

1. Type `/table` in the editor
2. Select "Table" from the dropdown
3. A 3x3 table appears with editing controls

### Populate Data

**Option 1: Manual Entry**
- Click any cell to edit
- Press `Tab` to move to next cell
- Press `Enter` to move to next row

**Option 2: Paste from Excel/Sheets**
- Copy cells from Excel or Google Sheets
- Click on the table block
- Paste (Cmd/Ctrl + V)
- Table auto-expands to fit data

**Option 3: Import CSV**
- Click "Import CSV" button
- Select a CSV file
- Data populates automatically

### Edit Structure

- **Add Row**: Click "Add Row" button in toolbar
- **Add Column**: Click "Add Column" button in toolbar
- **Delete Row**: Hover over row, click X button
- **Delete Column**: Hover over column header, click X button

### Presentation Mode

- Click "Preview" button to toggle presentation mode
- All editing UI disappears
- Clean, board-ready table with:
  - Bold header row with bottom border
  - Alternating row colors
  - Optimized spacing and typography
- Click "Exit Preview" to return to editing

## Project Structure

```
boardsmith_tables/
├── app/
│   ├── layout.tsx          # Root layout with Inter font
│   ├── page.tsx            # Home page with editor
│   └── globals.css         # Global styles and CSS variables
├── components/
│   ├── editor/
│   │   ├── editor.tsx      # Main Tiptap editor
│   │   ├── editor.css      # Editor-specific styles
│   │   └── commands-list.tsx # Slash command dropdown
│   └── table/
│       ├── table-block-view.tsx     # Main table block wrapper
│       ├── table-editor.tsx         # Editable table view
│       ├── table-presentation.tsx   # Read-only presentation view
│       └── table-toolbar.tsx        # Table action toolbar
├── extensions/
│   ├── slash-command.tsx   # Tiptap slash command extension
│   └── table-block.ts      # Custom table block node
├── lib/
│   ├── utils.ts            # Utility functions (cn helper)
│   ├── csv-parser.ts       # CSV file parsing
│   └── paste-parser.ts     # Clipboard data parsing
├── types/
│   └── table.ts            # TypeScript types and Zod schemas
└── PROJECT_BRIEF.md        # Original project requirements
```

## Key Design Decisions

### Why Not Full TanStack Table Integration?

For the MVP, we're using Tiptap's built-in table extension for simplicity. TanStack Table will be integrated in Phase 2 for:
- Sorting and filtering
- Virtual scrolling for large datasets
- Advanced column configurations

### Cell Editing UX

Click-once editing (not double-click) to mimic Excel behavior. Cells show "Click to edit" placeholder when empty.

### Presentation Mode

Rather than complex formatting panels, we offer a simple toggle between:
- **Edit Mode**: Full controls, gridlines, add/delete buttons
- **Presentation Mode**: Clean, professional output ready for boards

### Data Storage

No persistence in this prototype - purely in-memory state for demo purposes. Production version will integrate with Supabase.

## Development Notes

### Best Practices Implemented

- **TypeScript strict mode** for type safety
- **Zod schemas** for runtime validation
- **Component composition** - small, focused components
- **Custom hooks** for reusable logic (parsers)
- **Proper accessibility** - ARIA labels, keyboard navigation
- **Performance** - Lazy loading, optimized re-renders

### Browser Support

- Modern browsers only (Chrome, Edge, Safari, Firefox latest)
- ES2017+ JavaScript features
- CSS Grid and Flexbox

## Next Steps (Phase 2)

- [ ] TanStack Table integration for sorting/filtering
- [ ] Column data type selection (Number, Currency, Date)
- [ ] Advanced number formatting
- [ ] Conditional formatting rules
- [ ] Row grouping/collapsing
- [ ] Frozen headers for scrolling
- [ ] Export to PDF/Excel

## License

Proprietary - Boardsmith

---

Built with ❤️ for professional board reporting
