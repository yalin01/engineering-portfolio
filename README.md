# Portfolio

A responsive, dependency-free personal website. Open `index.html` directly in a browser, or run a local preview with Node.js.

## Preview

From this folder, run:

```sh
node serve.mjs
```

Open http://127.0.0.1:4173. Press Ctrl+C to stop the preview.

## Update your information

Edit `content.js`. Your name, introduction, GitHub link, projects, experience, and education are all stored there. Save the file and refresh the page.

### Add a project

Copy an existing entry in the `projects` list and change its values. Each project needs a unique `id`. Use `featured: true` to show it on the initial view. Other projects appear when visitors select **View all projects**.

- `categories` controls the Research, AI, and Software filters. Use one or more of those names.
- `category` is the short label displayed on the card.
- `art` selects an illustration from `signal`, `language`, `evaluation`, `speech`, `chess`, `cards`, or `pixel`.
- `contributions` and `tools` appear in the project details window.
- `repo` and `repoNote` are optional. Add a repository URL only when it belongs to that project.
- `game` is optional. Set it to a local HTML filename to show a playable project link.

## ANT PICNIC

The playable game is in `ant-picnic.html`. It includes ten levels, English and Chinese interfaces, animation speeds, and saved progress. Use the back link in the game to return to the portfolio.

### Add experience or education

Add an entry to the `experience` or `education` list in the same file. The page creates the corresponding rows automatically.

### Adjust the design

`styles.css` contains the layout, colors, responsive rules, and transitions. `artwork.js` contains the original SVG illustrations and animated signal sculpture. Set `motion: false` in `content.js` to stop the interactive sculpture and pointer effects. The site also follows the visitor’s reduced-motion preference.

## Publish

The website uses only static files. Upload the contents of this folder to a static hosting service, such as GitHub Pages. Keep the HTML, CSS, JavaScript, and SVG files together. No package installation or build step is required.

