# Vencord themes

Four animated 4K themes for Discord with [Vencord](https://vencord.dev/) or Vesktop. Each theme ships as a single CSS file with the artwork and animations built in. Enable one at a time.

| Theme | Appearance | Motion |
| --- | --- | --- |
| [Sakura Lake](./Sakura-Lake.theme.css) | A sunlit lake in Light mode and a moonlit lake in dark modes | Cherry petals and rippling reflections |
| [Zero Two · Thorn Garden](./zero-two/Zero-Two-Thorn-Garden.theme.css) | Crimson roses, warm pink accents and a rose Home icon | Drifting petals and soft points of light |
| [Zero Two · Phantom Signal](./zero-two/Zero-Two-Phantom-Signal.theme.css) | A midnight lake, cyan accents and a two-tone Home icon | A rotating yin-yang, faint scanline and shimmering water |
| [Zero Two · Phantom Sunset](./zero-two/Zero-Two-Phantom-Sunset.theme.css) | A golden lake, pink hair and peach accents | A rotating black-and-white yin-yang and shimmering water |

| [Thorn Garden](./zero-two/art/roses-4K.jpg) | [Phantom Signal](./zero-two/art/signal-preview.webp) | [Phantom Sunset](./zero-two/art/sunset-preview.webp) |
| --- | --- | --- |
| ![Zero Two surrounded by crimson roses](./zero-two/art/roses-4K.jpg) | ![Zero Two beside a dark lake beneath a circular emblem](./zero-two/art/signal-preview.webp) | ![Zero Two in front of a black-and-white yin-yang at sunset](./zero-two/art/sunset-preview.webp) |

## Online installation

Open **User Settings → Vencord → Themes → Online Themes** and paste one URL. If you already use Sakura Lake, replace the old URL with the one below to follow this repository under its new name.

**Sakura Lake**

```text
https://raw.githubusercontent.com/Cherygo/vencord-themes/main/Sakura-Lake.theme.css
```

**Zero Two · Thorn Garden**

```text
https://raw.githubusercontent.com/Cherygo/vencord-themes/main/zero-two/Zero-Two-Thorn-Garden.theme.css
```

**Zero Two · Phantom Signal**

```text
https://raw.githubusercontent.com/Cherygo/vencord-themes/main/zero-two/Zero-Two-Phantom-Signal.theme.css
```

**Zero Two · Phantom Sunset**

```text
https://raw.githubusercontent.com/Cherygo/vencord-themes/main/zero-two/Zero-Two-Phantom-Sunset.theme.css
```

## Local installation

1. Download [Sakura Lake](https://raw.githubusercontent.com/Cherygo/vencord-themes/main/Sakura-Lake.theme.css) or [all three Zero Two themes](https://github.com/Cherygo/vencord-themes/raw/refs/heads/main/zero-two/Zero-Two-Vencord.zip). Extract the ZIP if you chose Zero Two.
2. Open **User Settings → Vencord → Themes → Local Themes → Open Themes Folder**.
3. Copy the `.theme.css` files into that folder. Choose **Load missing Themes** if needed, then enable one theme.

## Appearance and motion

All four themes have separate tints for Friends and chats. They also style activity cards, settings, menus, tooltips, expression pickers, stream margins and profiles without custom colors.

The themes respect reduced motion. To turn off wallpaper animation manually, paste this into **Settings → Vencord → Edit QuickCSS**. Remove the rule to resume motion.

```css
:root {
    --sakura-motion: none !important;
    --zt-motion: none !important;
}
```

### Zero Two

All three editions keep their artwork when you switch between light and dark appearances. To pause just the yin-yang, add `:root { --zt-spin: paused; }` in QuickCSS. See the [Zero Two guide](./zero-two/README.md) for contrast controls, source files and build instructions.

### Sakura Lake

These QuickCSS settings show the default tints, activity card styling and stream background. Increase a tint toward 1 to darken the night scene or lighten the day scene behind text.

```css
:root {
    --sakura-night-tint: 0.35;
    --sakura-day-tint: 0.4;
}

#app-mount {
    --sakura-activity-bg: rgb(25 23 48 / 58%);
    --sakura-activity-blur: 10px;
    --sakura-activity-radius: 14px;
    --sakura-stream-backdrop: rgb(12 13 34 / 64%);
}
```
