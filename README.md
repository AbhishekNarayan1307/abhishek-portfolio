# Abhishek Narayan: Portfolio

Personal portfolio built with plain HTML, CSS, and JavaScript. No build step or dependencies.

Live links: [LinkedIn](https://www.linkedin.com/in/abhisheknarayan13/) · [GitHub](https://github.com/AbhishekNarayan1307) · [LeetCode](https://leetcode.com/u/Abhishek__Narayan/)

## Run locally

1. Open this folder in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**.
3. Or double-click `index.html` to open it in a browser.

## Structure

```
abhishek-portfolio/
├── index.html            # All content and sections
├── css/style.css         # Theme, layout, responsive rules
├── js/main.js            # Navbar, mobile menu, scroll reveal
└── assets/
    └── Abhishek_Narayan_Resume.pdf
```

## Theme

| Token | Hex | Used for |
|---|---|---|
| White / Card | `#FFFFFF` | Background, cards |
| Light Grey | `#F1F5F9` | Skill panels, tags |
| Royal Blue | `#2563EB` | Primary buttons, accents |
| Sky Blue | `#38BDF8` | Gradients, bullet dots |
| Navy | `#0F172A` | Headings, body emphasis |
| Slate | `#64748B` | Body text |
| Border | `#E2E8F0` | Dividers, card outlines |
| Pale Blue | `#EFF6FF` | Highlights, featured card |
| Emerald | `#10B981` | Status and "Completed" badges |

All colors are CSS variables at the top of `css/style.css`.

## Updating

- **Projects:** each project is an `<article class="card project">` block in `index.html`. Change the badge from `In Progress` to `Completed` when it's done.
- **Resume:** replace `assets/Abhishek_Narayan_Resume.pdf` with the new compiled PDF, keeping the same filename.
- **Links:** LinkedIn, GitHub, and LeetCode appear in the hero, the contact section, and the footer.

## Deploy free

- **GitHub Pages:** repo Settings > Pages > deploy from `main` branch, root folder.
- **Netlify / Vercel:** drag the folder into the dashboard or connect the repo.
