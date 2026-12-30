# To-Do List

A simple, responsive to-do list web app built with HTML, CSS, and JavaScript.

## Features

- Add new tasks
- Mark tasks as complete
- Delete individual tasks
- Clear all completed tasks
- Automatically save tasks in the browser using `localStorage`
- Responsive layout for desktop and mobile screens
- Sticky navigation bar with a live remaining-task count
- Animated page entry, task additions, completions, and removals
- Reduced-motion support for users who prefer fewer animations

## Getting Started

No installation or build step is required.

1. Clone or download this repository.
2. Open `index.html` in a modern web browser.

To serve the app locally with Python:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Project Files

- `index.html` - Page structure and task template
- `styles.css` - Layout, responsive design, and visual styles
- `app.js` - Task behavior and browser storage
- `README.md` - Project documentation

## Storage

Tasks are stored locally in the browser under the `todo-list-tasks` local-storage key. Tasks remain available after refreshing or reopening the page in the same browser profile.
