# Interactive React Task Manager

A responsive, interactive Task Manager app built with React, Vite, and Tailwind CSS.

## Features
- Add tasks with priority levels (low / medium / high)
- Mark tasks complete / incomplete
- Filter by All / Pending / Done
- Progress bar with live stats
- Dark mode toggle
- Responsive layout (mobile + desktop)

## Setup & Run

### Prerequisites
- Node.js >= 18
- npm >= 9

### Install dependencies
```bash
npm install
```

### Start the development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production
```bash
npm run build
```

## Project Structure
```
src/
  components/
    TaskCard.jsx    # Individual task row (reusable)
    StatsBar.jsx    # Progress bar + stats grid (reusable)
    FilterTabs.jsx  # All / Pending / Done filter tabs (reusable)
  App.jsx           # Root component — state lives here
  main.jsx          # Entry point
  index.css         # Tailwind directives
```
