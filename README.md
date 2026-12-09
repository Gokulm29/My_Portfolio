# Gokul M — AI/ML Engineer Portfolio

A personal portfolio site built with plain HTML5, CSS3 and vanilla JavaScript. There is no build step, framework or package to install.

## Folder structure

```
gokul-portfolio/
├── index.html              All page content (sections, project cards, certifications)
├── css/style.css           Design tokens at the top, then components and sections
├── js/script.js            Interactions, project modal content, contact form config
├── assets/
│   ├── images/             profile.jpg + four project cover images
│   ├── icons/              favicon.svg, favicon-32.png, apple-touch-icon.png
│   └── resume/             Gokul-Resume.pdf (used by every "Download resume" button)
└── README.md
```

## Run it locally

Opening `index.html` directly in a browser works. A local server is better, because it matches how the site behaves once it's hosted:

```bash
cd gokul-portfolio
python -m http.server 8000      # then open http://localhost:8000
```

In VS Code, the "Live Server" extension works too. Right-click `index.html` and choose "Open with Live Server".

## Replace the profile photo

1. Save your new photo as `assets/images/profile.jpg`. A portrait (4:5) image about 720 px wide works best.
2. If you use a different file name, update the `<img src="assets/images/profile.jpg">` line in the hero section of `index.html`.
3. To change which part of the photo shows, edit `object-position` under `.portrait__frame img` in `css/style.css`.

## Update the resume

Replace `assets/resume/Gokul-Resume.pdf` with your new PDF and keep the same file name. Visitors download it as `Gokul-M-Resume.pdf`. That name is set by the `download="..."` attribute on the resume links in `index.html`.

## Update project links and details

Each project's details live in two places:

| What | Where |
| --- | --- |
| Card: title, short description, features, badges, GitHub and Live demo buttons | `index.html`, inside `<section id="projects">` |
| Pop-up (modal): full write-up, results, tech stack, links | `js/script.js`, in the `PROJECTS` object |

To add a live demo link to a project that doesn't have one yet (for example the procurement system, or a Tableau Public link for the FIFA dashboard):

1. In `js/script.js`, set `demo: "https://your-link"` for that project.
2. In `index.html`, copy an existing "Live demo" `<a>` button into that project's `.project__actions` block and change its `href`.

A project with `demo: ""` shows no demo button. The site never shows an empty or placeholder link.

**Adding a new project:** copy one `<article class="project ...">` block, give it a new `data-project="yourid"` and `data-cat="genai"`, `"ml"` or `"analytics"` (used by the filters), and add a matching `yourid: { ... }` entry to `PROJECTS`.

**Project cover images** are original illustrations in `assets/images/` at 1200×750 px. Replace any of them with a PNG of the same name and ratio.

## Edit personal details

Search `index.html` for the value you want to change. Your email, LinkedIn and GitHub appear in the hero, the contact section and the footer. Also update:

- `<title>`, `<meta name="description">` and the Open Graph tags in `<head>`.
- The JSON-LD `Person` block in `<head>` (helps search engines).
- `CONFIG.EMAIL` and `CONFIG.ROLES` (the typed hero titles) at the top of `js/script.js`.
- The `canonical` URL in `<head>` once you know your live address.

Colors, fonts and spacing are CSS variables at the top of `css/style.css` (`--blue`, `--violet`, `--cyan`, `--font-display` and so on).

## Make the contact form send email

Out of the box, the form validates its fields and then opens the visitor's email app with the message filled in, addressed to you. The site says this clearly under the button, so it never claims a message was sent when it wasn't.

To receive messages directly in your inbox without running a server:

1. Create a free form at [Formspree](https://formspree.io) (Getform, Basin or similar services also work).
2. Copy the endpoint URL it gives you, e.g. `https://formspree.io/f/abcdwxyz`.
3. Paste it into `FORM_ENDPOINT` at the top of `js/script.js`.

The form then posts JSON to that endpoint and shows a real success or error message. The hidden `_gotcha` field is a honeypot that Formspree uses to filter spam.

## Deploy

### GitHub Pages
1. Create a repository. If you name it `Gokulm29.github.io`, the site lives at `https://gokulm29.github.io/`.
2. Upload the **contents** of `gokul-portfolio/` (so `index.html` sits at the repository root) and commit.
3. Open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site is live a minute or two later.

### Netlify
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `gokul-portfolio` folder onto the page.
2. To redeploy on every push, connect the GitHub repository instead. Leave the build command empty and set the publish directory to `/`.

### Vercel
1. Import the GitHub repository at [vercel.com/new](https://vercel.com/new).
2. Choose **Other** as the framework preset. Leave the build command empty and keep the output directory as the root.

## Features

- Sticky, blurred navigation with active-section highlighting and a full-screen mobile menu.
- Animated neural-network canvas in the hero. It pauses when off-screen or when the tab is hidden.
- Typed role rotator, a one-time page-load sequence, and scroll reveals using Intersection Observer.
- Skill and project category filters.
- Accessible project modals: focus trap, Escape to close, focus returns to the button you clicked.
- Contact form with inline validation, a copy-email button, back-to-top button and a cursor glow on desktop.
- SEO: meta description, Open Graph tags, JSON-LD and favicons.
- Respects `prefers-reduced-motion`, visible keyboard focus, no horizontal scroll down to 360 px.
- No icon library: icons are an inline SVG sprite at the top of `index.html`, so nothing extra loads. The only external request is Google Fonts (Sora + IBM Plex Sans).
