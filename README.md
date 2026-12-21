# Harsh Rajgor

[My portfolio](https://h4rz.github.io/) covers my mobile engineering work, tools for AI agents, open-source contributions and [browser games](https://h4rz-games.github.io/).

## Preview locally

Run this from the repository root and open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory redesign
```

The site uses static HTML, CSS and JavaScript. No npm install or build is needed. The older React implementation remains in `src/` and `public/`.

## Update the site

- Edit [index.html](redesign/index.html) for work, projects and game links.
- Replace [resume.pdf](redesign/resume.pdf) to update the résumé.
- Edit [style.css](redesign/style.css) for layout and [landscape.js](redesign/landscape.js) for the pixel art.

## Contributions

[The refresh script](.github/update-contributions.py) groups merged public pull requests by repository, newest merge first. It skips my repositories, forks, archived projects and the exclusions listed in the script. Each entry links to up to three recent pull requests.

The local preview uses [a saved snapshot](redesign/contributions.json). To refresh it, sign in to GitHub CLI and run `python3 .github/update-contributions.py` from the repository root.

## Publishing

[Publish portfolio](.github/workflows/pages.yml) refreshes contributions and deploys only `redesign/` to GitHub Pages. It runs when site or workflow files change on `main`, daily at 06:23 UTC, or manually from GitHub Actions. The daily refresh updates the published site without creating commits.
