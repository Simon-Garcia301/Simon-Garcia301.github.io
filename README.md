# Simon Garcia Salmeron’s engineering portfolio

[simongarcia.engineer](https://simongarcia.engineer/) runs on Jekyll and GitHub Pages. Start with the [portfolio action plan](docs/portfolio-action-plan.md) for content updates and the [publishing guide](docs/publishing.md) for setup, review and release.

## Where to edit

| Change | Source |
| --- | --- |
| Name, biography, contact details, skills and theme | [_config.yml](_config.yml) |
| Homepage sections and navigation | [index.html](index.html) and [_includes](_includes/) |
| Portrait and résumé | [Profile image](assets/images/profile-image/) and [Resume.pdf](assets/resume/Resume.pdf) |
| Project pages and figures | [_projects](_projects/) and the [project template](docs/templates/project.md) |
| Layout and styling | [_layouts](_layouts/) and [css](css/) |
| DIW software citations and illustrations | [Lab Suite](src/diw-lab-suite/) and [illustration script](scripts/generate_diw_images.py) |
| Plans, archived reviews and supporting media | [Documentation index](docs/README.md) |

## Preview and verify

After [installing the dependencies](docs/publishing.md#local-setup), use the commands below from the repository root. Run the preview in a separate terminal and open [localhost](http://127.0.0.1:4000/).

```sh
python scripts/check_project_site.py --build
bundle exec jekyll serve --host 127.0.0.1
```

The [verification workflow](.github/workflows/verify.yml) runs on pull requests to `main` and pushes to `main`. GitHub Pages publishes from `main`. Keep original research, working drafts and approval records outside this public repository.

The portfolio uses the [Free-To-Engineer template](https://github.com/leea12/freeToEngineer) by Lowinertia. See [template instructions](docs/archive/template/README.md) and [license](LICENSE).
