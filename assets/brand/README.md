# Kritique Kapital logo: [kk]_

Lowercase kk in Archivo SemiBold (600) inside square brackets, followed by a cursor.
All letters are converted to outlines, so the files look right without the font installed.

## Colors
- Ice blue (main): #8fd6ff
- Mint (alternate, spring): #8edfc0. Full four-season palette in palette.css
- Ground: #0c0d11
- Text: #f5f7fb
- Deep mint cursor for light backgrounds: #23735a

## Files
- kk-mark.svg: main mark, ice blue
- kk-mark-live.svg: same mark with a blinking cursor (stops blinking when the visitor has Reduce Motion on)
- kk-mark-white.svg (white with mint cursor), kk-mark-on-light.svg
- kk-lockup.svg, kk-lockup-live.svg, kk-lockup-on-light.svg: long version, "[kk] kritique kapital_" (Archivo 500). On long versions the cursor sits after the name, not after [kk].
- The [k] tab icon (favicon.svg, favicon.ico) lives in assets/icons
- app-icon.svg: [k] on a dark rounded square
- kk-mark-800.png, kk-lockup-1200.png: PNG copies. The favicon and app icon PNGs live in assets/icons.

## Using the blinking version on the site
Use it as an image so the cursor animates:

    <img src="/assets/brand/kk-mark-live.svg" alt="Kritique Kapital" width="190" height="120">

The favicon and app icon files in assets/icons were replaced with the new [k] icon, keeping the same names, so index.html needs no change.

## Four seasons
seasons/ holds the mark, live mark, on-light mark, lockups and favicon in each season color:
winter #8fd6ff (ice blue), spring #8edfc0 (mint), summer #efc488 (sun), autumn #ffb89d (rust).
They all share the ice blue's lightness and softness. Deeper versions for light backgrounds are in palette.css.
