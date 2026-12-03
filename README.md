# TextMode

A retro DOS text-mode inspired theme for [Hugo](https://gohugo.io/). Plain CSS with progressive JavaScript enhancements. No npm, no Bootstrap, no external dependencies.

Made to work properly via curl and text browsers like links too!

![TextMode Theme Screenshot](images/screenshot.png)

**[Live Demo](https://mgomersbach.github.io/textmode/)**

## Features

- **7 color schemes** - DOS Default, Borland, Norton Commander, Windows 1.0, Amber Terminal, Green Phosphor, IBM PC DOS. Visitors can switch via the `[ THEME ]` picker, saved to localStorage.
- **Text browser compatible** - Tested in `links`, `lynx`, and `w3m`. Horizontal navbar, aligned columns, no broken layouts.
- **Progressive JS enhancements** - Boot animation, DOS block cursor, dismissible alerts, typewriter effect, code copy buttons. Everything works without JS.
- **Hugo image processing** - `figure` shortcode renders images in DOS window frames with automatic resizing via page bundles.
- **Syntax highlighting** - Hugo's built-in Chroma with any theme (default: solarized-dark). Code font defaults to Fira Code Nerd Font.
- **Code copy buttons** - Click `[ COPY ]` to copy a whole block, or click any line to copy just that line.
- **DOS window frames** - Double-border and single-border frames with drop shadows on all components.
- **CSS-only interactions** - Dropdowns (`<details>`), mobile nav (checkbox hack), modals (`:target`), accordions, blink animation.
- **No build tools required** - Plain CSS, bundled and fingerprinted by Hugo. No Sass, no npm, no Node.js.

## Installation

### Option 1: Hugo Module (recommended)

Initialize your site as a Hugo module if you haven't already:

```bash
hugo mod init github.com/your-username/your-site
```

Add the theme to your `hugo.toml`:

```toml
[module]
  [[module.imports]]
    path = "github.com/mgomersbach/textmode"
```

Then run:

```bash
hugo mod get -u
```

### Option 2: Git Submodule

```bash
cd your-hugo-site
git submodule add https://github.com/mgomersbach/textmode.git themes/textmode
```

Set the theme in `hugo.toml`:

```toml
theme = "textmode"
```

### Option 3: Manual Download

Download the [latest release](https://github.com/mgomersbach/textmode/releases) and extract it to `themes/textmode/`.

## Quick Start

Create a minimal `hugo.toml`:

```toml
baseURL = "https://your-site.com/"
locale = "en"
title = "My Site"
theme = "textmode"

[markup.goldmark.renderer]
  unsafe = true

[markup.highlight]
  style = "solarized-dark"
  guessSyntax = true

[params]
  author = "Your Name"
  description = "My retro website"
  bootAnimation = true

[menus]
  [[menus.main]]
    name = "Home"
    pageRef = "/"
    weight = 1
  [[menus.main]]
    name = "Posts"
    pageRef = "/posts"
    weight = 2
```

Create your first post:

```bash
hugo new posts/hello-world.md
```

Start the dev server:

```bash
hugo server
```

## Configuration

### Color Schemes

Set a default color scheme in `hugo.toml`:

```toml
[params]
  colorScheme = "borland"
```

Available schemes:

| Value | Description |
|-------|-------------|
| *(empty)* | DOS Default - blue background, gray text, yellow links |
| `borland` | Turbo Pascal IDE - blue background, yellow text, cyan accents |
| `norton` | Norton Commander - blue background, white text, cyan headers |
| `win1` | Windows 1.0 - white background, black text, blue title bars |
| `amber` | Amber Terminal - black background, amber text |
| `green` | Green Phosphor - black background, green text |
| `ibm` | IBM PC DOS - black background, gray/white text |

Visitors can switch schemes via the `[ THEME ]` picker in the navbar. Their choice is saved to `localStorage`.

### Boot Animation

```toml
[params]
  bootAnimation = true    # Enable the DOS boot screen effect
```

Fine-tune via a `<script>` tag before the closing `</body>`:

```html
<script>
  dosTui = {
    fastLoad: false,     // Skip animation entirely
    onePass: true,       // Skip cursor fly-by (second pass)
    speedFactor: 2.0,    // Animation speed multiplier
    cursor: false        // Disable DOS block cursor
  };
</script>
```

### Disable JavaScript

```toml
[params]
  disableJS = true
```

The site works fully without JS. All interactive components fall back to CSS-only or static HTML.

### Syntax Highlighting

Uses Hugo's built-in Chroma. Set any [Chroma style](https://xyproto.github.io/splash/docs/all.html):

```toml
[markup.highlight]
  style = "solarized-dark"
  guessSyntax = true
```

Code blocks use Fira Code Nerd Font by default, falling back to the DOS pixel font.

### Custom CSS

Put overrides in `assets/css/custom.css` in your site. The theme loads it after its own styles when it exists. Most of the look is driven by CSS custom properties, so you can usually just redefine them:

```css
:root {
  --dos-bg: #000;
  --dos-font-size: 16px;
  --dos-line-height: 18px;
}
```

See [`assets/css/variables.css`](assets/css/variables.css) for the full list.

## Shortcodes

### Figure

Renders an image in a DOS window frame:

```markdown
{{</* figure src="photo.jpg" caption="My photo" alt="Description" */>}}
```

Parameters:

| Parameter | Description |
|-----------|-------------|
| `src` | Image path (page bundle) or URL |
| `caption` | Caption text below the image |
| `alt` | Alt text for accessibility |
| `title` | Window title bar text (defaults to filename in uppercase) |
| `link` | Makes the image clickable |
| `width` | Override width (skips auto-resize) |
| `attr` | Attribution text |
| `attrlink` | Attribution link URL |

For page bundle images, Hugo automatically resizes to 800px wide.

### Progress

Renders a progress bar. Text browsers get a `[######----] 60%` gauge instead.

```markdown
{{</* progress value="60" type="success" */>}}
```

`type` is optional: `success`, `danger`, `info` or `warning`.

## Components

The theme includes DOS-styled versions of common UI components. See the [Components demo](/components/) for examples.

**Layout:** container, 12-column CSS grid, responsive breakpoints

**Typography:** headings with `>>> <<<` decorators, `/emphasis/` slashes, `## legend ##` markers

**Interactive:** `< Button >` with 3D press effect, dropdowns, accordions, modals, tabs

**Data:** bordered tables with hover, progress bars, labels/badges, pagination

**Containers:** DOS windows (double-border), panels (single-border), wells, hero unit with blink, alerts

**Forms:** inputs, textareas, CSS-only checkboxes `[✓]` and radios `(•)`

## Text Browser Support

The theme is designed to work well in text-mode browsers like `links`, `lynx`, and `w3m`:

- Navbar renders horizontally (no `<ul>/<li>`)
- File listings use `<table>` for column alignment
- JS-only elements are hidden via `style="display:none"`
- `<details>/<summary>` content shows expanded
- All content is accessible without CSS or JS
- Decorations the CSS draws (`>>> h3 <<<`, breadcrumb `>`, tag separators, progress gauges) are spelled out in text browsers

Use the `tb-only` class for your own text-browser-only text. The stylesheet hides it, but browsers without CSS show it:

```html
<nav class="breadcrumb">
  <span class="tb-only">&gt;&gt; </span><a href="/">Home</a><span class="tb-only"> &gt; </span><span class="active">Here</span>
</nav>
```

## Requirements

- Hugo v0.158.0 or later (the standard edition; extended is not needed)
- No Node.js, npm, or external build tools required

## License

MIT License. See [LICENSE](LICENSE).
