# Publishing the portfolio

## Local setup

Use Ruby 3.3, Bundler 2.5.22 and Python 3.10 or newer. On Windows, [RubyInstaller with Devkit](https://rubyinstaller.org/downloads/) supplies the compiler for native gems. The lockfile covers Windows x64 UCRT and Linux x86-64.

From the repository root, run once per installation.

```sh
gem install bundler -v 2.5.22
bundle install
```

Use `python3` if your system uses that command for Python. On a new platform, run `bundle lock --add-platform PLATFORM` with the platform from `bundle platform`, then review the lockfile changes.

## Start an update

Start with a clean working tree. Fetch the latest published branch and create a topic branch.

```sh
git status -sb
git fetch origin main
git switch -c portfolio/describe-change origin/main
```

Edit the [source files](../README.md#where-to-edit). Keep unpublished material in your local research folder. GitHub exposes every committed file, including files excluded from Jekyll.

For a new project, copy the [template](templates/project.md) to `_projects/<slug>/index.md` and replace the sample content. Use a lowercase, hyphenated slug and a unique numeric order. Store figures beside the Markdown file. The listing and gallery resolve filenames to `/projects/<slug>/`, and the page lives at `/projects/<slug>/index/`. Match filename case. Each numbered reference needs a matching citation. For math-heavy pages, set `math: true` in the front matter to load MathJax.

## Refresh the homepage carousel

When project images or the WebP thumbnails in `assets/carousel/square` and `assets/carousel/wide` change, rebuild the shared image sheet with Node.js 22 or newer. The browser downloads this sheet once and shuffles the tiles on each visit.

```sh
npm install --no-save --package-lock=false sharp
node scripts/build_project_reel.cjs
```

Commit the updated source images, `assets/images/project-reel.webp` and `_data/project_reel.json` together. The normal Jekyll build uses these generated files directly.

## Verify before pushing

```sh
python scripts/check_project_site.py --build
git diff --check
git status --short
```

The production build replaces the generated `_site` directory. The checker verifies expected pages, links, image descriptions, citations, the résumé, domain and public file locations. Run it without `--build` to inspect an existing build, or pass a different output directory. External links and source accuracy require manual review.

Use `bundle exec jekyll serve --host 127.0.0.1` for a local preview. Check the affected pages at mobile and desktop widths. Restart the server after changing `_config.yml`. Stop it before running the production check.

## Publish and confirm

1. Stage the intended files with `git add -- <paths>`. Review `git diff --cached` and run `git diff --cached --check`.
2. Commit the change and run `git push -u origin HEAD`. Open a [pull request](https://github.com/Simon-Garcia301/Simon-Garcia301.github.io/compare) against `main`. Include the affected URLs and checks performed.
3. Review the **Verify portfolio** job. Resolve any failures before merging. This job checks the build. GitHub Pages handles deployment separately.
4. Merge the approved pull request. Confirm the **pages build and deployment** run for that commit in [Actions](https://github.com/Simon-Garcia301/Simon-Garcia301.github.io/actions). Check the [live site](https://simongarcia.engineer/) and the changed links.
5. For a rollback, use **Revert** on the merged pull request, review the resulting pull request, and verify the new deployment.

Keep the root [CNAME](../CNAME) and the `url` in [_config.yml](../_config.yml) aligned with the [Pages settings](https://github.com/Simon-Garcia301/Simon-Garcia301.github.io/settings/pages). The existing publishing source is `main` at the repository root.
