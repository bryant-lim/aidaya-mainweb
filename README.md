# AIDaya

The landing page at [app.aidaya.my](https://app.aidaya.my/): a directory of games and 3D worlds built with AI.

Plain HTML, CSS and JavaScript, with nothing to build. GitHub Pages serves the `main` branch, so a push goes live by itself.

## Add a project

1. Put two pictures in `img/`: a wide photo (about 1600 x 900) and a poster (900 x 1350, with the top quarter left plain for the title).
2. Copy a block in `projects.js` and change its text, link, colours and `updated` date.

The three newest projects fill the hero. The filter is made from each project's `cat` list.

## Run it

```sh
python3 -m http.server 8000
```
