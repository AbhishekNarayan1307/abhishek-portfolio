# Abhishek Narayan: Portfolio

A minimal, dark portfolio site. Plain HTML, CSS, and JavaScript, so there is nothing to install.

## Run it locally

1. Open this folder in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**.

Or just double-click `index.html` to open it in your browser.

## Structure

```
abhishek-portfolio/
├── index.html          # All content and sections
├── css/style.css       # Theme, layout, responsive rules
├── js/main.js          # Navbar, mobile menu, scroll reveal
└── assets/
    └── Abhishek_Narayan_Resume.pdf
```

## Customizing

- **Colors:** edit the `:root` variables at the top of `css/style.css`. The accent is `--accent` (currently gold, `#f2c230`).
- **Content:** edit `index.html`. Each project is one `<article class="card project">` block.
- **Resume:** replace `assets/Abhishek_Narayan_Resume.pdf` with a new file of the same name.
- **Project in progress:** change the status badge from `In Progress` to `Completed` when it's done.

## Deploy free

- **GitHub Pages:** push to a repo, then Settings > Pages > deploy from `main`.
- **Netlify / Vercel:** drag the folder into the dashboard, or connect the repo.
