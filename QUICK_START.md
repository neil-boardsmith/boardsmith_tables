# Quick Start Guide

## Development Server is Running!

Your Boardsmith Tables prototype is now live at:
**http://localhost:3005**

## Test the Features

### 1. Insert a Table
- Type `/table` in the editor
- Press Enter to select from the dropdown
- A 3x3 table appears

### 2. Edit Cells
- Click any cell to edit
- Press `Tab` to move to the next cell
- Press `Enter` to move to the next row
- Press `Escape` to cancel editing

### 3. Copy-Paste from Excel/Sheets
- Open Excel or Google Sheets
- Copy some cells (Cmd/Ctrl + C)
- Click on the table in the editor
- Paste (Cmd/Ctrl + V)
- The table automatically expands to fit your data!

### 4. Import CSV
- Click the "Import CSV" button
- Select `sample-data.csv` (included in the project)
- Watch the data populate instantly

### 5. Add/Remove Rows and Columns
- Click "Add Row" or "Add Column" buttons
- Hover over rows/columns to see delete (X) buttons
- Click X to remove

### 6. Toggle Presentation Mode
- Click the "Preview" button
- Editing UI disappears
- Clean, board-ready table with professional styling
- Click "Exit Preview" to return to editing

## What's Working

✅ Slash command (`/table`)
✅ Click-to-edit cells with keyboard navigation
✅ Copy-paste from Excel/Google Sheets
✅ CSV file drag-drop and import
✅ Add/remove rows and columns
✅ Presentation mode toggle
✅ Professional gray palette styling
✅ Clean, monochrome design
✅ TypeScript strict mode
✅ Zero compilation errors

## Project Structure

```
boardsmith_tables/
├── app/                    # Next.js 14 App Router
├── components/
│   ├── editor/            # Tiptap editor and slash commands
│   └── table/             # Table block components
├── extensions/            # Custom Tiptap extensions
├── lib/                   # Utilities (CSV/paste parsers)
├── types/                 # TypeScript types
└── sample-data.csv        # Test data
```

## Next Steps for Demo

1. Open http://localhost:3005 in your browser
2. Type `/table` to insert a table
3. Paste data from a spreadsheet or import the sample CSV
4. Edit cells using keyboard navigation
5. Toggle to presentation mode
6. Share with your dev team!

## Known Limitations (MVP)

- No data persistence (in-memory only)
- Basic table styling (Phase 2 will add advanced formatting)
- No sorting/filtering yet (Phase 2 with full TanStack integration)
- No conditional formatting (Phase 2)
- No data type detection (Phase 2)

## Development Commands

```bash
# Start dev server
pnpm dev

# Type check
pnpm tsc --noEmit

# Build for production
pnpm build

# Start production server
pnpm start

# Lint
pnpm lint
```

## Tech Stack Highlights

- **Next.js 14** (App Router, TypeScript strict mode)
- **Tiptap** (Rich text editor with custom extensions)
- **TanStack Table** (Ready for Phase 2 integration)
- **Shadcn/UI** (Design system foundation)
- **PapaParse** (CSV parsing)
- **Zod** (Type-safe schemas)
- **Tailwind CSS** (Professional styling)

---

**Ready to demo!** Open http://localhost:3005 and explore the prototype.
