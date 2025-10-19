# Boardsmith Table Block - Project Overview & North Star

Boardsmith is a world-class, block-based editor for professional board reporting, built with modern React ecosystem (next.js app, using tip tap rich editor with slash commands, shadcn components)

## Project Vision

This project is to create the table component that will where users can seamlessly insert, edit, and format professional tables alongside rich text, transforming raw data (P&L, KPIs, etc.) into board-ready presentations. The table block should feel like a native part of the document flow while offering spreadsheet-level power with enterprise-grade polish.

**Key Philosophy**: Clean, intuitive, professional. No clunky modals, no jarring context switches—just fluid editing that makes CFOs, marketers look like design pros.

## User Flow (The North Star)

### 1. Insert Table Block
- User types `/table` or clicks "+" → selects "Table" (from tip tape editor)
- Empty 3x3 grid drops in as a native block with drag handles
- Floating toolbar appears: "Import Data", "Add Row/Column", "Format"

### 2. Populate Data
- **Copy-Paste**: Direct from Excel/Google Sheets → auto-expands grid
- **Drag-Drop**: CSV/Excel files → instant parsing and population
- **Manual**: Click-to-edit cells with Tab/Enter navigation

### 3. Define Data Types
- Select column header → contextual menu sets (right-click?):
  - Number (for KPIs, enables calculations)
  - Currency (auto-formatting with $ symbols)
  - Date (timeline sorting, format recognition)
  - Text (default for labels)
  - Others?

### 4. Edit & Structure
- Inline cell editing (excel like)
- Drag-to-reorder columns
- Insert/delete rows/columns via toolbar
- Grouping: Collapsible row sections for hierarchies (P&L categories)

### 5. Professional Formatting
- Selection-based toolbar: Bold, colors, borders, alignment
- Number formatting: Currency, percentage, decimals presets
- Conditional rules: "If < 0, red background", "Forecast = gray italics"
- Table settings: Remove gridlines, freeze headers, alternating rows

### 6. Board-Ready Polish
- Preview toggle hides editing UI, shows clean presentation view
- Subtle shadows, professional typography, optimal spacing
- Embedded naturally with surrounding text blocks

### 7. Document Integration
- Drag to reorder with other blocks (text, headings, images)
- Duplicate blocks, maintain document flow
- Export entire document as PDF/PPT

## 🛠 Tech Stack

### Core Framework
- React 18 + TypeScript (strict typing for data structures)
- Tiptap (rich text editor with block-based architecture)
- TanStack Table (headless table logic, virtualization, sorting)
- Shadcn/UI (beautiful, customizable components)
- Tailwind CSS (utility-first styling, dark mode support)

### Table-Specific
- @tanstack/react-table (core table engine)
- react-dnd (drag-drop for files, column reordering)
- zod (data validation, type inference)
- date-fns (date parsing/formatting)
- PapaParse (CSV parsing for imports)

### Editor Integration
- @tiptap/react + @tiptap/extension-table (table block foundation)
- Custom Tiptap node for advanced table features
- react-hotkeys-hook (keyboard shortcuts)

### Styling & UX
- clsx + tailwind-merge (conditional classes)
- lucide-react (clean icons)
- framer-motion (smooth animations, transitions)
- Font inter
- Boardsmith: uses tailwind gray palette, brand color is teal (500) but boardsmith utilises heavy use of neutral colours and monochromatic use of tailwind colours.

### Utilities
- zod (schema validation for data types)
- immer (immutable state updates for complex table state)
- react-use (utility hooks)

## Design System Principles

### Visual Excellence
- **Clean Typography**: Use Shadcn's typography scale
- **Subtle Shadows**: Depth without distraction
- **Color System**: Semantic colors (success=green, warning=orange, error=red)
- **High Contrast**: WCAG AA compliant for boardroom projectors
- **Dark Mode**: Native support for late-night prep

### Interaction Quality
- **Contextual Toolbars**: Float on selection, disappear when not needed
- **Progressive Disclosure**: Simple defaults, power features on demand
- **Real-time Feedback**: Live previews as you format
- **Keyboard-First**: Excel-like navigation (Tab, Enter, Arrow keys)

### Professional Polish
- **Frozen Headers**: Scroll large datasets without losing context
- **Alternating Rows**: Subtle zebra striping for readability
- **Conditional Formatting**: Visual storytelling through color
- **Print-Optimized**: CSS media queries for perfect PDF export

## Core Features to Implement

### Phase 1: MVP Table Block
- Basic Tiptap table node integration
- Copy-paste from spreadsheets
- Drag-drop CSV/Excel import
- Inline cell editing
- Basic formatting (bold, colors, borders)
- Column data type detection

### Phase 2: Power Features
- TanStack Table integration (sorting, filtering)
- Row grouping/collapsing
- Conditional formatting rules
- Advanced number formatting
- Preview mode toggle

### Phase 3: Polish & Integration
- Professional table styling
- Document block reordering
- Export functionality (PDF generation)
- Keyboard shortcuts
- Performance optimizations

## 🎯 Success Metrics
- **Time to Board-Ready**: <5 minutes from raw data to polished table
- **Intuitiveness**: Non-technical users format without tutorials
- **Professional Output**: Indistinguishable from agency-designed reports
- **Performance**: Smooth with 1,000+ rows via virtualization
- **Accessibility**: Screen reader friendly, keyboard navigable
