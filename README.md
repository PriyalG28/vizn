# VYZN SWITCH website

Landing page for **VYZN SWITCH**, a removable stick-on corrective lens for short sight.
A student concept by Group 06, MDI Gurgaon: Aayush Gupta, Bhoomika Hinduja, Nadeem Akhter, Priyal Gupta, Rajat Saboo and Rahul Singh.

Plain HTML, CSS and JavaScript. No build step, no libraries.

## Files

```
index.html        the page
css/styles.css    all styles and animations
js/main.js        interactions (lens reveal, power match, shades maths, packs, Blur Buster, confetti)
js/quiz.js        Fact or Cap quiz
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

## Game 2: Blur Buster

A 30 second game in the Play section. Each street sign is blurred; players drag the VYZN lens over it to read it
and tap the right answer. Faster answers score more, three right in a row doubles the points, a wrong answer costs 50.
The best score is saved in the player's browser, and the Share button sends the score to friends.
Tip for the presentation: put the site on screen, ask the audience to scan the QR code on the cover slide and play, then ask for the top scores.

## Game 1: Fact or Cap?

A swipe quiz about the product. Ten claims picked at random from fifteen (glue or water, price, powers, astigmatism,
packaging, the market and more). Swipe the card right for Fact or left for Cap, or tap the buttons. Ten seconds each.
Quick right answers score more, three in a row doubles them, and every answer shows a one line explanation.
The end screen shows how many you got right, a rank and a share button.
Tip for the presentation: put it on the big screen and let the audience shout "fact" or "cap" together.

## Game 2: Blur Buster

A 30 second game in the Play section. Each street sign is blurred; players drag the VYZN lens over it to read it
and tap the right answer. Faster answers score more, three right in a row doubles the points, a wrong answer costs 50.
The best score is saved in the player's browser, and the Share button sends the score to friends.
Tip for the presentation: put the site on screen, ask the audience to scan the QR code on the cover slide and play, then ask for the top scores.

## Game 1: The 60 Second Switch

The product itself, as a game. Players do the real VYZN steps on three pairs of sunglasses against the clock:
wipe (rub away every smudge), wet (tap for one drop of water), press (drag the lens from its case onto the sunglass lens)
and smooth (pop every bubble). Then the lens peels off and moves to the next pair. The end screen shows total time,
how well centred each lens was and a rank, and the best time is saved in the browser.
Tip for the presentation: ask a volunteer to play it live and see if they beat "under a minute a pair".

## What moves

- Intro loader where the two lenses fly together
- Headline words that spring up one by one
- Hero sunglasses that tilt in 3D with the mouse
- Lens shaped cursor and magnetic buttons (mouse and trackpad only)
- Ticker that speeds up and reverses with your scroll
- Blurred street that turns sharp wherever the lens goes
- Cards that tilt in 3D, scroll reveals, count up numbers and confetti on pre-order and on a good game score

Everything calms down automatically for visitors who turn on Reduce Motion.


## Editorial lookbook update

The `Lookbook` section is an editorial-style image gallery added to the landing page. Its four generated campaign images live in `assets/lookbook-*.jpg`. The section is responsive and linked from the top navigation.
