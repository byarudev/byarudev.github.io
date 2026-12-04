# Site Under Construction (Windows XP style)

A nostalgic "this site is under construction" page that looks like a Windows XP desktop. Visitors see a draggable XP window with a progress bar and cycling status messages, a taskbar with a live clock, and desktop icons they can double-click.

> This is an unofficial, fan-made tribute. It is not affiliated with or endorsed by Microsoft.

## Features

- XP desktop with wallpaper, desktop icons and taskbar
- Luna-style window with title bar, minimize, maximize and close buttons
- Draggable window, plus a taskbar tab to minimize and restore it
- Animated green progress bar with rotating "loading" messages
- Live taskbar clock
- Start button and desktop icons that show "still under construction" dialogs
- An "Under Construction" icon that reopens the window after it's closed

## Getting started

No build step. Clone the repo and open `index.html` in a browser, or serve the folder with any static server:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

To deploy, upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, etc.).

## Customize

- **Text and loading messages:** edit the `HTML` and `MSGS` variables at the top of `js/construction.js`.
- **Progress bar and window styling:** `css/construction.css`.
- **Wallpaper:** replace `images/background.jpg`.

## Project structure

```
index.html          the page
css/
  style.css         desktop and taskbar styles
  luna.css          XP window and dialog styles
  construction.css  this page's content styles
js/
  xp-ui.js          window and dialog helpers
  construction.js   page logic
lib/                jQuery and jQuery UI
images/             wallpaper and icons
```

## Built with

HTML, CSS, JavaScript, jQuery and jQuery UI.

## Credits

- The desktop and taskbar styling and images are based on the [Online Windows XP Simulator](https://pranx.com) by Pranx, used with the author's permission.
- Windows XP icons and artwork belong to Microsoft and are used here only for nostalgic, non-commercial purposes.

## License

Add your license here. Third-party assets keep their original owners' rights.
