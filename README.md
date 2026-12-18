# WilWin Group — Website

Static marketing website for **WilWin Group** — company building & operational excellence, from inception to IPO.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Structure

```
website/
├── index.html          # Main one-page site
├── 404.html            # Custom "not found" page (used by GitHub Pages)
├── .nojekyll           # Tells GitHub Pages to serve files as-is
├── css/styles.css      # All styles
├── js/main.js          # Navigation, tabs, scroll animations
└── assets/img/
    ├── wwg-logo.png    # Company logo
    └── favicon.svg     # Browser tab icon
```

## Preview locally

Open `index.html` directly in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Publish on GitHub Pages

1. Create a new repository on GitHub and upload the **contents** of this `website` folder to the repository root.
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the site will be live at `https://<username>.github.io/<repository>/`.

### Custom domain (optional)

Add your domain under **Settings → Pages → Custom domain** (this creates a `CNAME` file), then point your DNS at GitHub Pages as described in GitHub's documentation.

## Contact

The contact section lets visitors message **WilWinGroup.com@gmail.com** through Gmail:

- **Message us on Gmail** opens a new Gmail message addressed to the company.
- **Send a quick message** form opens Gmail with the visitor's name, company, topic and message already filled in. No server or third-party form service is needed.
- A **Copy email** button and a fallback `mailto:` link are included for visitors who don't use Gmail.

To change the address, search `index.html` and `js/main.js` for `WilWinGroup.com@gmail.com`.
