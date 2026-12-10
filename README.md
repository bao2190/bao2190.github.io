# Benjamin Odhiambo — portfolio

> **Status:** Research, Plan and Build done; two layouts published for comparison. Waiting on a classmate review. Decisions are in [SPEC.md](SPEC.md); the learning record is in [LEARNING.md](LEARNING.md).

My portfolio, published at **https://bao2190.github.io/**. It is aimed at Business Analyst internships (with IT support second) and shows two case studies — [The Forever Tee](https://github.com/bao2190/IS117-Brand-Studio) and [Just Sneaks](https://github.com/bao2190/just-sneaks) — plus a résumé draft and links to my LinkedIn and GitHub.

Two layouts with the same content are built for comparison:

- **Layout A** (`index.html`): one scrolling page.
- **Layout B** (`b.html`): a short home page linking to `work-forever-tee.html`, `work-just-sneaks.html` and `resume.html`.

`research.html` and `plan.html` show how the site was planned. My career reflection stays private in Canvas.

## Run it

Use Node.js 22.16+ (or 24+).

```sh
npm ci
npm run dev
```

## Check it

```sh
npm run check
```

Formatting, HTML/CSS/JavaScript lint, server tests, and Playwright browser tests with axe accessibility checks.

## Publish

Pushes to `main` run **Check and publish**. Set **Settings → Pages → Source → GitHub Actions** once.

## Credits

The server, checks and workflow come from the IS117 Brand Studio template (see [LICENSE](LICENSE)).
