# UI Developer Assessment - Landing Page

This is a responsive landing page built to match the provided Adobe XD design. It focuses on a clean UI, smooth interactions, and a maintainable codebase.

## Tech Stack
- **HTML5 & SCSS**: Using a modular SCSS architecture (variables, components) compiled into a single stylesheet.
- **Vanilla JavaScript (ES6)**: Used for mobile navigation, scroll listeners, and smooth section routing without relying on jQuery.
- **SwiperJS**: Handles the touch-friendly news and testimonial carousels.
- **Bootstrap 4**: Used strictly for the responsive grid system to ensure perfect alignment across devices.

## How to Run Locally

1. Clone or download the repository.
2. Open the project folder in VS Code and use the **Live Server** extension to launch `index.html`.
   *(Alternatively, you can run `npx http-server` from the root directory).*

## Development (SCSS)

If you need to compile the SCSS source files:

```bash
# Install dependencies (sass)
npm install

# Compile the SCSS into CSS
npx sass scss/style.scss css/style.css

# Watch for changes
npx sass --watch scss/style.scss css/style.css
```
*(Note: Please do not edit `css/style.css` directly as it is auto-generated from the SCSS folder).*

## Core Structure
- `/scss/` - Contains all modular styles broken down by component.
- `/js/` - Contains `main.js` with all custom logic.
- `/assets/` - Images, vectors, and SVG icons.
