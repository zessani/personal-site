# Zayyan Zafar Essani: Personal Site

A one-page personal website with my experience, education, skills, projects,
hackathons, and contact links. Made for extra credit in CSc 337 (Web Programming)
at the University of Arizona.

## What it uses

Only HTML, CSS, and plain JavaScript, the tools covered in class. It uses no frameworks,
libraries, CDNs, npm packages, build step, or server code.

- **HTML** for the page and its sections
- **CSS** for the layout, light and dark colors, and one media query for phones
- **JavaScript** for:
  - loading `projects.json` with `fetch` and building the project cards with
    `createElement` and `appendChild`
  - filtering projects by tag without reloading the page
  - the light and dark toggle, which `localStorage` remembers

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The page |
| `style.css` | All styles |
| `script.js` | Projects, filters, theme toggle |
| `projects.json` | Project data |
| `README.md` | This file |

## Run it locally

`fetch` does not work when the page is opened straight from the file system, so
serve the folder first. For example, from inside the folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. The VS Code Live Server extension also works.

## Deploy on Vercel

1. Import this GitHub repo on vercel.com.
2. Set Framework Preset to **Other**. Leave the build command empty and the output
   directory as the root.
3. Deploy. Vercel serves the files as they are.

## Editing projects

Add or change an entry in `projects.json`. Each project needs `name`, `date`,
`event`, `description`, `tags` (an array), `github`, and `demo` (use `""` when there
is no demo).
