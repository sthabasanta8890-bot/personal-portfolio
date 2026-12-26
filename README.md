# Portfolio (React + Tailwind CSS)

Needs Node.js 20.19 or newer.

    npm install      # first time only
    npm run dev      # work on the site, open the address it prints
    npm run build    # makes the dist/ folder that you upload to hosting

Opening index.html by double-clicking will not work. Use npm run dev.

## Where to edit

| What | File |
|---|---|
| Name, links, intro text, projects, experience, terminal answers | src/data.js |
| Each popup's text and design | src/windows/ |
| Popup frame (title bar, size, drag) | src/components/Window.jsx |
| Desktop icons, intro, clock | src/components/ |
| Colours and fonts | @theme in src/index.css |
| Pictures, resume.pdf, blog pages | public/ |

Screen sizes: `max-lg:` = tablet and phone (up to 1023px), `phone:` = up to 600px.

## Before you publish

- Replace [username] and YOUR-USERNAME in src/data.js.
- Replace public/resume.pdf with your real resume.
- The project cards link to projects/... pages that do not exist yet. Add them in public/projects/.
- Finish the posts in public/blog/.
