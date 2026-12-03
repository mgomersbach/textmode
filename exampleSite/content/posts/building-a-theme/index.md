---
title: "Building a DOS Theme for Hugo"
date: 2026-04-03
description: "How the TextMode theme recreates a DOS text-mode look in Hugo."
tags: ["hugo", "css"]
---

This post documents the process of creating a text-mode Hugo theme from scratch - no Bootstrap, no npm, just Hugo and plain CSS.

## Design Decisions

The key insight was that a DOS text-mode interface is actually *simpler* than modern web design. No gradients, no rounded corners, no subtle shadows. Just:

1. A fixed-width monospace font
2. A 16-color palette
3. Box-drawing borders (single and double)
4. Drop shadows made of solid color blocks

## The CGA Palette

The entire theme uses only 16 colors from the original CGA adapter:

{{< figure src="palette.png" caption="The original EGA 16-color palette" alt="EGA Color Palette" title="PALETTE.PNG" >}}

These 16 colors were enough to create every DOS interface you remember.

## CSS Tricks

### Box Shadows for Depth

In DOS, windows had a "shadow" on the right and bottom edges. We achieve this with CSS:

```css
.dos-window {
  border: 6px double white;
  box-shadow: 10px 10px black;
}
```

### The Blink Effect

The original `text-decoration: blink` is deprecated, so we use CSS animations:

```css
@keyframes blink {
  0%, 49% { visibility: visible; }
  50%, 100% { visibility: hidden; }
}
```

### Buttons with Decorators

The iconic `< Button >` uses pseudo-elements:

```css
.btn::before { content: "< "; }
.btn::after  { content: " >"; }
```

## Progressive Enhancement

The theme works without JavaScript. When JS is available, you get:

{{< alert >}}Boot animation - the blue screen reveal effect{{< /alert >}}
{{< alert type="success" >}}Code copy buttons - click to copy blocks or individual lines{{< /alert >}}
{{< alert type="error" >}}This is what an error alert looks like in the theme{{< /alert >}}

## Screenshot Gallery

Here are some interfaces that inspired this theme:

{{< figure src="dosgrid.png" caption="DOS character grid - every pixel is on a strict 8x14 grid" alt="DOS character grid reference" title="DOSGRID.PNG" >}}

## What's Next

Future plans include:

- [ ] CRT scanline effect via CSS background patterns
- [ ] More color schemes (Commodore 64, ZX Spectrum)
- [x] Progressive JS enhancements
- [x] Text browser compatibility
- [x] Color scheme picker

---

*640K ought to be enough for anybody.* - Misattributed to Bill Gates
