# VYZN SWITCH website

Landing page for **VYZN SWITCH**, a removable stick-on corrective lens for short sight.
A student concept by Group 06, MDI Gurgaon: Aayush Gupta, Bhoomika Hinduja, Nadeem Akhter, Priyal Gupta, Rajat Saboo and Rahul Singh.

Plain HTML, CSS and JavaScript. No build step, no libraries.

## Files

```
index.html        the page
css/styles.css    all styles and animations
js/main.js        interactions (lens reveal, power match, shades maths, packs, confetti)
assets/           pictures and the favicon
.nojekyll         tells GitHub Pages to serve the files as they are
```

## Put it on GitHub Pages

1. Create a new public repository on GitHub, for example `vyzn-switch`.
2. Upload everything in this folder to the repository (Add file > Upload files, then drag the files and folders in). Keep the folder structure.
3. Open **Settings > Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then Save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/vyzn-switch/`.

## Run it on your computer

Double click `index.html`, or from this folder run `python3 -m http.server` and open http://localhost:8000.

## What moves

- Intro loader where the two lenses fly together
- Headline words that spring up one by one
- Hero sunglasses that tilt in 3D with the mouse
- Lens shaped cursor and magnetic buttons (mouse and trackpad only)
- Ticker that speeds up and reverses with your scroll
- Blurred street that turns sharp wherever the lens goes
- Cards that tilt in 3D, scroll reveals, count up numbers and confetti on pre-order

Everything calms down automatically for visitors who turn on Reduce Motion.
